import { stegaClean } from "next-sanity";
import SmartLink from "@/components/SmartLink";
import { type LinkValue, resolveLink } from "@/lib/link";

type Button = {
  _key: string;
  label?: string | null;
  link?: LinkValue | null;
  variant?: string | null;
};

const baseClassName =
  "inline-flex items-center justify-center rounded-md px-5 py-2.5 font-semibold transition-opacity hover:opacity-85";

const variantClassName = (variant: string | null | undefined) =>
  stegaClean(variant) === "outline"
    ? "border-2 border-primary text-primary"
    : "bg-primary text-primary-foreground";

/** A row of buttons, skipping any whose link is incomplete. */
const ButtonGroup = ({
  buttons,
  className = "",
}: {
  buttons: Button[] | null | undefined;
  className?: string;
}) => {
  const resolved = (buttons ?? []).flatMap((button) => {
    const to = resolveLink(button.link);
    return to && button.label ? [{ ...button, to }] : [];
  });
  if (resolved.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {resolved.map(({ _key, label, to, variant }) => (
        <SmartLink
          className={`${baseClassName} ${variantClassName(variant)}`}
          key={_key}
          to={to}
        >
          {label}
        </SmartLink>
      ))}
    </div>
  );
};
export default ButtonGroup;
