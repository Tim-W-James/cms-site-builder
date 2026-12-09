import { type StegaBranded, stegaClean } from "next-sanity";
import type { ReactNode } from "react";
import type { SectionStyle } from "@/sanity.types";

type Background = NonNullable<SectionStyle["background"]>;
type Width = NonNullable<SectionStyle["width"]>;

const backgroundClassNames = {
  default: "",
  muted: "surface-muted",
  primary: "surface-primary",
} as const satisfies Record<Background, string>;

const widthClassNames = {
  narrow: "max-w-3xl",
  normal: "max-w-5xl",
  wide: "max-w-7xl",
} as const satisfies Record<Width, string>;

/** Applies a section's background and content width. */
const SectionShell = ({
  style,
  className = "",
  children,
}: {
  style?: StegaBranded<SectionStyle> | null;
  className?: string;
  children: ReactNode;
}) => {
  const { background, width } = stegaClean(style) ?? {};
  return (
    <section
      className={`py-10 ${backgroundClassNames[background ?? "default"]}`}
    >
      <div
        className={`mx-auto w-full px-4 ${widthClassNames[width ?? "normal"]} ${className}`}
      >
        {children}
      </div>
    </section>
  );
};
export default SectionShell;
