import { buttonClassName } from "@/components/buttonClassName";
import SmartLink from "@/components/SmartLink";
import { type LinkValue, resolveLink } from "@/lib/link";

type Button = {
  _key: string;
  label?: string | null;
  link?: LinkValue | null;
  variant?: string | null;
};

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
          className={`${buttonClassName(variant)} inline-flex items-center justify-center px-5 py-2.5`}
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
