import type { ReactNode } from "react";
import Tooltip from "@/components/Tooltip";
import type { RichTextMark } from "@/lib/sanity/queries";

const TooltipMark = ({
  children,
  value,
}: {
  children: ReactNode;
  value?: RichTextMark<"tooltip">;
}) =>
  value?.text ? (
    <Tooltip
      className="cursor-help underline decoration-dotted underline-offset-4"
      text={value.text}
    >
      {children}
    </Tooltip>
  ) : (
    children
  );
export default TooltipMark;
