import { ArrowRightIcon } from "@sanity/icons/ArrowRight";
import {
  Box,
  Card,
  Container,
  Flex,
  Grid,
  Heading,
  Stack,
  Text,
} from "@sanity/ui";
import { useSchema } from "sanity";
import { StateLink } from "sanity/router";
import {
  type ContentShortcut,
  contentShortcuts,
} from "@/plugins/contentShortcuts";

const ShortcutCard = ({ typeName, title, action }: ContentShortcut) => {
  const schemaType = useSchema().get(typeName);
  const Icon = schemaType?.icon;
  return (
    <Card
      as={StateLink}
      border
      padding={4}
      radius={3}
      state={{ panes: [[{ id: typeName }]] }}
      style={{ textDecoration: "none" }}
    >
      <Flex direction="column" gap={4} height="fill">
        <Flex align="center" gap={3}>
          {Icon ? (
            <Text size={2}>
              <Icon />
            </Text>
          ) : null}
          <Text size={2} weight="semibold">
            {title}
          </Text>
        </Flex>
        <Box flex={1}>
          <Text muted size={1}>
            {schemaType?.description}
          </Text>
        </Box>
        <Flex align="center" gap={2}>
          <Text size={1} weight="medium">
            {action}
          </Text>
          <Text size={1}>
            <ArrowRightIcon />
          </Text>
        </Flex>
      </Flex>
    </Card>
  );
};

/** Shortcuts shown beside the content list until something is opened. */
const ContentOverview = () => (
  <Box overflow="auto" padding={5} style={{ height: "100%" }}>
    <Container width={2}>
      <Stack gap={5}>
        <Stack gap={4}>
          <Heading as="h1" size={3}>
            What would you like to edit?
          </Heading>
          <Text as="p" muted size={2}>
            Choose an item below or from the list on the left.
          </Text>
        </Stack>
        <Grid gap={3} gridTemplateColumns={[1, 1, 1, 2, 3]}>
          {contentShortcuts.map((shortcut) => (
            <ShortcutCard key={shortcut.typeName} {...shortcut} />
          ))}
        </Grid>
      </Stack>
    </Container>
  </Box>
);
export default ContentOverview;
