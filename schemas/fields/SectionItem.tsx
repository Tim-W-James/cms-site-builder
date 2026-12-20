import { Badge, Box, Stack } from "@sanity/ui";
import type { ItemProps } from "sanity";

const isHidden = (value: unknown) =>
  typeof value === "object" &&
  value !== null &&
  "isHidden" in value &&
  value.isHidden === true;

/** A section in the page's list, marked when visitors can't see it. */
const SectionItem = (props: ItemProps) =>
  isHidden(props.value) ? (
    <Stack gap={2}>
      <Box>
        <Badge tone="caution">Hidden from visitors</Badge>
      </Box>
      <div style={{ opacity: 0.6 }}>{props.renderDefault(props)}</div>
    </Stack>
  ) : (
    props.renderDefault(props)
  );
export default SectionItem;
