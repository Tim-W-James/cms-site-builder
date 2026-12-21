import {
  Box,
  Button,
  Card,
  Dialog,
  Flex,
  Spinner,
  Stack,
  Text,
} from "@sanity/ui";
import { useToast } from "@sanity/ui/toast";
import { useEffect, useId, useState } from "react";
import {
  getPublishedId,
  type PerspectiveStack,
  type SanityDocument,
  useClient,
  useSchema,
  useWorkspace,
} from "sanity";
import { Preview } from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";
import { IntentLink } from "sanity/router";
import { publicEnv } from "@/lib/env/public";
import { hiddenTypeNames } from "@/plugins/hiddenTypeNames";
import {
  type DraftChanges,
  loadDraftChanges,
  publishDrafts,
} from "@/plugins/publishAll/draftChanges";

type State =
  | { status: "checking" }
  | { status: "failed" }
  | { status: "checked"; changes: DraftChanges }
  | { status: "publishing"; changes: DraftChanges };

const draftPerspective: PerspectiveStack = ["drafts"];

const countChanges = (count: number) =>
  count === 1 ? "1 change" : `${count} changes`;

const DraftLink = ({
  draft,
  onOpen,
}: {
  draft: SanityDocument;
  onOpen: () => void;
}) => {
  const schemaType = useSchema().get(draft._type);
  if (!schemaType) {
    return null;
  }
  return (
    <Card
      as={IntentLink}
      border
      intent="edit"
      onClick={onOpen}
      padding={2}
      params={{ id: getPublishedId(draft._id), type: draft._type }}
      radius={2}
      style={{ textDecoration: "none" }}
    >
      <Flex align="center" gap={3}>
        <Box flex={1}>
          <Preview
            layout="default"
            perspectiveStack={draftPerspective}
            schemaType={schemaType}
            value={draft}
          />
        </Box>
        <Text muted size={1}>
          {schemaType.title}
        </Text>
      </Flex>
    </Card>
  );
};

const DraftList = ({
  description,
  drafts,
  onOpen,
}: {
  description: string;
  drafts: SanityDocument[];
  onOpen: () => void;
}) =>
  drafts.length > 0 ? (
    <Stack gap={3}>
      <Text as="p" size={1}>
        {description}
      </Text>
      {drafts.map((draft) => (
        <DraftLink draft={draft} key={draft._id} onOpen={onOpen} />
      ))}
    </Stack>
  ) : null;

const DialogBody = ({
  state,
  onClose,
}: {
  state: State;
  onClose: () => void;
}) => {
  if (state.status === "checking") {
    return (
      <Flex align="center" gap={3}>
        <Spinner />
        <Text size={1}>Checking your changes…</Text>
      </Flex>
    );
  }
  if (state.status === "failed") {
    return (
      <Text as="p" size={1}>
        Your changes couldn't be loaded. Check your internet connection, then
        close this and try again.
      </Text>
    );
  }
  const { ready, blocked } = state.changes;
  if (ready.length + blocked.length === 0) {
    return (
      <Text as="p" size={1}>
        Everything is published. There are no changes waiting.
      </Text>
    );
  }
  return (
    <Stack gap={5}>
      <DraftList
        description="Visitors will see these as soon as you publish. Check that nothing here is unfinished."
        drafts={ready}
        onOpen={onClose}
      />
      <DraftList
        description="These won't be published, because they have something to fix or link to an item that does. Open one to see what's needed."
        drafts={blocked}
        onOpen={onClose}
      />
    </Stack>
  );
};

/** Lists every unpublished change, then publishes those without errors. */
const PublishAllDialog = ({ onClose }: { onClose: () => void }) => {
  const client = useClient({ apiVersion: publicEnv.apiVersion });
  const workspace = useWorkspace();
  const toast = useToast();
  const dialogId = useId();
  const [state, setState] = useState<State>({ status: "checking" });

  useEffect(() => {
    if (state.status !== "checking") {
      return;
    }
    let isCurrent = true;
    const finish = (nextState: State) => {
      if (isCurrent) {
        setState(nextState);
      }
    };
    loadDraftChanges(client, workspace, hiddenTypeNames).then(
      (changes) => finish({ status: "checked", changes }),
      () => finish({ status: "failed" }),
    );
    return () => {
      isCurrent = false;
    };
  }, [client, workspace, state.status]);

  const readyCount = "changes" in state ? state.changes.ready.length : 0;
  const isPublishing = state.status === "publishing";

  const publish = async () => {
    if (state.status !== "checked") {
      return;
    }
    const { changes } = state;
    setState({ status: "publishing", changes });
    try {
      const { areRedirectsSaved } = await publishDrafts(client, changes);
      toast.push({
        status: "success",
        title: `Published ${countChanges(changes.ready.length)}`,
      });
      if (!areRedirectsSaved) {
        toast.push({
          status: "warning",
          title: "Couldn't redirect old page addresses to the new ones",
          description:
            "Links to the old addresses will stop working. Ask your developer to add redirects.",
        });
      }
      onClose();
    } catch (error) {
      toast.push({
        status: "error",
        title: "Nothing was published",
        description: `Something may have been edited since it was checked, or you may not have permission to publish. Check the list and try again. ${error instanceof Error ? error.message : ""}`,
      });
      setState({ status: "checking" });
    }
  };

  return (
    <Dialog
      footer={
        <Flex gap={2} justify="flex-end" padding={3}>
          <Button
            disabled={isPublishing}
            mode="bleed"
            onClick={onClose}
            text={readyCount > 0 ? "Cancel" : "Close"}
          />
          {readyCount > 0 ? (
            <Button
              loading={isPublishing}
              onClick={publish}
              text={`Publish ${countChanges(readyCount)}`}
              tone="positive"
            />
          ) : null}
        </Flex>
      }
      header="Publish all changes"
      id={dialogId}
      onClose={isPublishing ? undefined : onClose}
      width={1}
    >
      <Box padding={4}>
        <DialogBody onClose={onClose} state={state} />
      </Box>
    </Dialog>
  );
};
export default PublishAllDialog;
