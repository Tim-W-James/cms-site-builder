import { WarningOutlineIcon } from "@sanity/icons/WarningOutline";
import { Card, Flex, Heading, Stack, Text } from "@sanity/ui";
import { useEffect, useState } from "react";
import { getPublishedId, useClient, useSchema } from "sanity";
import { IntentLink } from "sanity/router";
import { publicEnv } from "@/lib/env/public";
import {
  type DocumentPlaceholders,
  loadPlaceholders,
} from "@/plugins/placeholders";

type State =
  | { status: "checking" }
  | { status: "failed" }
  | { status: "checked"; documents: DocumentPlaceholders[] };

const DocumentItem = ({ document, placeholders }: DocumentPlaceholders) => {
  const typeTitle = useSchema().get(document._type)?.title ?? document._type;
  const title =
    document._type === "page" && typeof document.title === "string"
      ? document.title
      : typeTitle;
  return (
    <Stack gap={3}>
      <Heading as="h3" size={0}>
        {title}
      </Heading>
      <Stack as="ul" gap={3} style={{ margin: 0, paddingLeft: "1.25em" }}>
        {placeholders.map(({ text, path }) => (
          <Text as="li" key={path} size={2}>
            <IntentLink
              intent="edit"
              params={{
                id: getPublishedId(document._id),
                type: document._type,
                mode: "structure",
                path,
              }}
            >
              {text}
            </IntentLink>
          </Text>
        ))}
      </Stack>
    </Stack>
  );
};

/**
 * Lists the starter text that hasn't been replaced, linked to where it's
 * edited. Shows nothing once it's all gone.
 */
const PlaceholderChecklist = () => {
  const client = useClient({ apiVersion: publicEnv.apiVersion });
  const [state, setState] = useState<State>({ status: "checking" });

  useEffect(() => {
    let isCurrent = true;
    const finish = (nextState: State) => {
      if (isCurrent) {
        setState(nextState);
      }
    };
    loadPlaceholders(client).then(
      (documents) => finish({ status: "checked", documents }),
      () => finish({ status: "failed" }),
    );
    return () => {
      isCurrent = false;
    };
  }, [client]);

  if (state.status === "checking") {
    return null;
  }
  if (state.status === "failed") {
    return (
      <Card border padding={4} radius={2}>
        <Text as="p" size={2}>
          Your website couldn't be checked for example text. Check your internet
          connection, then reload the page.
        </Text>
      </Card>
    );
  }
  if (state.documents.length === 0) {
    return null;
  }
  return (
    <Card border padding={4} radius={2} tone="caution">
      <Stack gap={4}>
        <Flex align="center" gap={2}>
          <Text size={1}>
            <WarningOutlineIcon />
          </Text>
          <Heading as="h2" size={1}>
            Example text to replace
          </Heading>
        </Flex>
        <Text as="p" size={2}>
          Your website started with example text, and some of it is still there.
          Choose an item to replace or remove it, then publish.
        </Text>
        {state.documents.map((item) => (
          <DocumentItem key={item.document._id} {...item} />
        ))}
      </Stack>
    </Card>
  );
};
export default PlaceholderChecklist;
