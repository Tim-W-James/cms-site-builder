import type { SanityClient } from "@sanity/client";
import {
  getPublishedId,
  type SanityDocument,
  validateDocument,
  type Workspace,
} from "sanity";
import {
  findPathChange,
  type PathChange,
  redirectMutations,
} from "@/plugins/pathRedirects";

export type DraftChanges = {
  /** Drafts that can be published together. */
  ready: SanityDocument[];
  /** Drafts with errors, or that need another draft that has them. */
  blocked: SanityDocument[];
  /** Published pages in `ready` whose address changes. */
  pathChanges: PathChange[];
};

type CheckDraft = (
  draft: SanityDocument,
  /** Published ids of every draft that would be published with this one. */
  publishingIds: ReadonlySet<string>,
) => Promise<boolean>;

const draftsQuery = `*[_id in path("drafts.**")] | order(_type asc, _updatedAt desc)`;
const publishedQuery = "*[_id in $ids]{_id, path}";

/** The ids of all documents and assets that a value refers to. */
export const collectReferenceIds = (value: unknown): string[] => {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const nestedIds = Object.values(value).flatMap(collectReferenceIds);
  return "_ref" in value && typeof value._ref === "string"
    ? [value._ref, ...nestedIds]
    : nestedIds;
};

/**
 * Splits drafts into those that can be published together and those that
 * can't. Blocking one can block others that refer to it, so the rest are
 * checked again until they all pass.
 */
export const splitDrafts = async (
  drafts: SanityDocument[],
  canPublish: CheckDraft,
): Promise<Pick<DraftChanges, "ready" | "blocked">> => {
  const publishingIds = new Set(drafts.map(({ _id }) => getPublishedId(_id)));
  const checked = await Promise.all(
    drafts.map(async (draft) => ({
      draft,
      isReady: await canPublish(draft, publishingIds),
    })),
  );
  const ready = checked.filter(({ isReady }) => isReady);
  if (ready.length === drafts.length) {
    return { ready: drafts, blocked: [] };
  }
  const rest = await splitDrafts(
    ready.map(({ draft }) => draft),
    canPublish,
  );
  const blocked = checked.filter(({ isReady }) => !isReady);
  return {
    ready: rest.ready,
    blocked: [...blocked.map(({ draft }) => draft), ...rest.blocked],
  };
};

/**
 * Loads and validates every draft. References between drafts are allowed,
 * unlike when publishing one at a time, because they're published together.
 */
export const loadDraftChanges = async (
  client: SanityClient,
  workspace: Workspace,
  hiddenTypeNames: ReadonlySet<string>,
): Promise<DraftChanges> => {
  const allDrafts = await client.fetch<SanityDocument[]>(
    draftsQuery,
    {},
    { perspective: "raw" },
  );
  const drafts = allDrafts.filter(
    ({ _type }) => workspace.schema.has(_type) && !hiddenTypeNames.has(_type),
  );
  const ids = new Set([
    ...drafts.map(({ _id }) => getPublishedId(_id)),
    ...collectReferenceIds(drafts),
  ]);
  const published = await client.fetch<{ _id: string; path: unknown }[]>(
    publishedQuery,
    { ids: [...ids] },
    { perspective: "raw" },
  );
  const publishedById = new Map(published.map((doc) => [doc._id, doc]));

  const { ready, blocked } = await splitDrafts(
    drafts,
    async (document, publishingIds) => {
      const markers = await validateDocument({
        document,
        workspace,
        currentUser: workspace.currentUser,
        getDocumentExists: ({ id }) =>
          Promise.resolve(publishedById.has(id) || publishingIds.has(id)),
      });
      return !markers.some(({ level }) => level === "error");
    },
  );

  const pathChanges = ready.flatMap((draft) => {
    const pageId = getPublishedId(draft._id);
    const change =
      draft._type === "page"
        ? findPathChange(pageId, publishedById.get(pageId), draft)
        : undefined;
    return change ? [change] : [];
  });
  return { ready, blocked, pathChanges };
};

/**
 * Publishes the drafts in one transaction, so either all or none go live. It
 * fails if a draft has been edited since it was checked.
 */
export const publishDrafts = async (
  client: SanityClient,
  { ready, pathChanges }: DraftChanges,
): Promise<{ areRedirectsSaved: boolean }> => {
  await client.action(
    ready.map(({ _id, _rev }) => ({
      actionType: "sanity.action.document.publish",
      draftId: _id,
      ifDraftRevisionId: _rev,
      publishedId: getPublishedId(_id),
    })),
  );
  if (pathChanges.length === 0) {
    return { areRedirectsSaved: true };
  }
  try {
    await client.transaction(redirectMutations(pathChanges)).commit();
    return { areRedirectsSaved: true };
  } catch {
    return { areRedirectsSaved: false };
  }
};
