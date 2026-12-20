import { useToast } from "@sanity/ui/toast";
import { useState } from "react";
import {
  type DocumentActionComponent,
  type DocumentActionDescription,
  useClient,
} from "sanity";
import { publicEnv } from "@/lib/env/public";
import { readPath } from "@/lib/pagePath";
import { findPathChange, redirectMutations } from "@/plugins/pathRedirects";

type ActionWrapper = (
  action: DocumentActionComponent,
) => DocumentActionComponent;

/**
 * Sanity doesn't export its built-in actions, so they're wrapped in factories,
 * as its docs describe. Caching each wrapper per original keeps component
 * identity stable when the actions resolver runs again, so state isn't lost.
 */
const memoiseWrapper = (wrap: ActionWrapper): ActionWrapper => {
  const cache = new WeakMap<DocumentActionComponent, DocumentActionComponent>();
  return (action) => {
    const cached = cache.get(action);
    if (cached) {
      return cached;
    }
    const wrapped = wrap(action);
    wrapped.action = action.action;
    cache.set(action, wrapped);
    return wrapped;
  };
};

/**
 * Wraps Publish so that changing a published page's address creates a
 * redirect from the old address, keeping existing links and search results
 * working. Moving a page back removes the now-unneeded redirect.
 */
export const withRedirectOnPublish = memoiseWrapper((publishAction) => {
  // biome-ignore lint/nursery/noComponentHookFactories: memoised per original action, see memoiseWrapper
  const PublishWithRedirect: DocumentActionComponent = (props) => {
    const client = useClient({ apiVersion: publicEnv.apiVersion });
    const toast = useToast();
    const description = publishAction(props);
    if (!description) {
      return description;
    }

    const pathChange = findPathChange(props.id, props.published, props.draft);
    if (!pathChange) {
      return description;
    }

    return {
      ...description,
      onHandle: async () => {
        // Best effort: a failed redirect shouldn't stop the page publishing
        try {
          await client.transaction(redirectMutations([pathChange])).commit();
        } catch {
          toast.push({
            status: "warning",
            title: `Couldn't redirect /${pathChange.from} to the new address`,
            description:
              "Links to the old address will stop working. Ask your developer to add a redirect.",
          });
        }
        description.onHandle?.();
      },
    };
  };
  return PublishWithRedirect;
});

/**
 * Wraps Delete with a reminder that the page's address will stop working,
 * before Sanity's own confirmation.
 */
export const withDeleteWarning = memoiseWrapper((deleteAction) => {
  // biome-ignore lint/nursery/noComponentHookFactories: memoised per original action, see memoiseWrapper
  const DeleteWithWarning: DocumentActionComponent = (props) => {
    const [isConfirming, setIsConfirming] = useState(false);
    const description = deleteAction(props);
    const path = readPath(props.published);
    if (!(description && path)) {
      return description;
    }

    const dialog: DocumentActionDescription["dialog"] = isConfirming
      ? {
          type: "confirm",
          tone: "caution",
          message: `Links to /${path} from other websites, bookmarks and search results will stop working. If another page replaces this one, turn on Advanced and add a redirect from "${path}" to it.`,
          onCancel: () => setIsConfirming(false),
          onConfirm: () => {
            setIsConfirming(false);
            description.onHandle?.();
          },
        }
      : description.dialog;

    return { ...description, onHandle: () => setIsConfirming(true), dialog };
  };
  return DeleteWithWarning;
});
