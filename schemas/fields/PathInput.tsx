import { Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { useEffect, useRef, useState } from "react";
import {
  getPublishedId,
  type SanityDocument,
  type SlugInputProps,
  set,
  useDocumentStore,
  useFormValue,
} from "sanity";
import { readPath, slugify } from "@/lib/pagePath";

/**
 * The published version of a document: `null` if it has none, or `undefined`
 * until that's known.
 */
const usePublishedDocument = (documentId: unknown, documentType: unknown) => {
  const { pair } = useDocumentStore();
  const [published, setPublished] = useState<SanityDocument | null>();

  useEffect(() => {
    if (typeof documentId !== "string" || typeof documentType !== "string") {
      return;
    }
    const subscription = pair
      .editState(getPublishedId(documentId), documentType)
      .subscribe((state) =>
        setPublished(state.ready ? state.published : undefined),
      );
    return () => subscription.unsubscribe();
  }, [pair, documentId, documentType]);

  return published;
};

/**
 * Fills the path from the title until the document is first published, so
 * new pages get a sensible address without a click. Once published, the path
 * is locked behind a warning, as changing it breaks existing links.
 */
const PathInput = (props: SlugInputProps) => {
  const { value, onChange, renderDefault } = props;
  const documentId = useFormValue(["_id"]);
  const documentType = useFormValue(["_type"]);
  const title = useFormValue(["title"]);
  const published = usePublishedDocument(documentId, documentType);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const previousTitle = useRef(title);

  const currentPath = value?.current;
  const publishedPath = readPath(published);
  const isUnpublished = published === null;
  const isPublished = Boolean(published);

  useEffect(() => {
    if (!isUnpublished || typeof title !== "string") {
      return;
    }
    const titleBefore = previousTitle.current;
    previousTitle.current = title;
    if (title === titleBefore) {
      return;
    }
    // Leave paths the editor has typed themselves
    const pathBefore =
      typeof titleBefore === "string" ? slugify(titleBefore) : "";
    if (currentPath && currentPath !== pathBefore) {
      return;
    }
    const nextPath = slugify(title);
    if (nextPath && nextPath !== currentPath) {
      onChange(set({ _type: "slug", current: nextPath }));
    }
  }, [title, currentPath, isUnpublished, onChange]);

  if (isPublished && !isUnlocked && currentPath === publishedPath) {
    return (
      <Card border padding={3} radius={2}>
        <Flex align="center" gap={3} justify="space-between">
          <Text>/{currentPath}</Text>
          <Button
            mode="ghost"
            onClick={() => setIsUnlocked(true)}
            text="Change address"
          />
        </Flex>
      </Card>
    );
  }

  return (
    <Stack gap={3}>
      {isPublished ? (
        <Card padding={3} radius={2} tone="caution">
          <Text size={1}>
            {documentType === "page"
              ? "When you publish a new address, visitors using the old one are sent here automatically. Search results may show the old address for a few weeks, and anywhere you've shared it is worth updating."
              : "Changing the address of a published page breaks links to it from other websites, bookmarks and search results."}
          </Text>
        </Card>
      ) : null}
      {renderDefault(props)}
    </Stack>
  );
};
export default PathInput;
