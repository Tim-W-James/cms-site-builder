import { Box, Flex } from "@sanity/ui";
import { type StringInputProps, set } from "sanity";
import { isHexColour } from "@/lib/theme/contrast";

/** A colour picker beside the usual text box, which accepts a typed colour code. */
const ColorInput = (props: StringInputProps) => {
  const { value, onChange, readOnly, renderDefault, schemaType } = props;
  return (
    <Flex align="center" gap={2}>
      <input
        aria-label={`Pick a colour: ${schemaType.title}`}
        disabled={readOnly}
        onChange={(event) => onChange(set(event.currentTarget.value))}
        style={{ height: 35, width: 48, cursor: "pointer" }}
        type="color"
        value={isHexColour(value) ? value : "#000000"}
      />
      <Box flex={1}>{renderDefault(props)}</Box>
    </Flex>
  );
};
export default ColorInput;
