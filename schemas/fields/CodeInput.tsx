import { TextArea } from "@sanity/ui";
import type { StringInputProps } from "sanity";

/** A text box in a fixed-width font, so code lines up as it does on the page. */
const CodeInput = ({ elementProps }: StringInputProps) => (
  <TextArea
    {...elementProps}
    padding={3}
    rows={12}
    spellCheck={false}
    style={{ fontFamily: "monospace", whiteSpace: "pre" }}
  />
);
export default CodeInput;
