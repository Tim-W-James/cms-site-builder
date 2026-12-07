import { Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { useEffect, useRef, useState } from "react";
import {
  getPublishedId,
  type SlugInputProps,
  set,
  useEditState,
  useFormValue,
} from "sanity";
import { slugify } from "@/lib/pagePath";

const readPath = (document: unknown) => {
  if (typeof document !== "object" || document === null) {
    return;
  }
  const path = "path" in document ? document.path : undefined;
  return typeof path === "object" &&
    path !== null &&
    "current" in path &&
    typeof path.current === "string"
    ? path.current
    : undefined;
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
  const editState = useEditState(
    typeof documentId === "string" ? getPublishedId(documentId) : "",
    typeof documentType === "string" ? documentType : "",
  );
  const [isUnlocked, setIsUnlocked] = useState(false);
  const previousTitle = useRef(title);

  const currentPath = value?.current;
  const publishedPath = readPath(editState.published);
  const isPublished = editState.ready && editState.published !== null;

  useEffect(() => {
    if (!editState.ready || isPublished || typeof title !== "string") {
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
  }, [title, currentPath, editState.ready, isPublished, onChange]);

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
            Changing the address of a published page breaks links to it from
            other websites, bookmarks and search results until search engines
            find the new address.
          </Text>
        </Card>
      ) : null}
      {renderDefault(props)}
    </Stack>
  );
};
export default PathInput;
