import { type StegaBranded, stegaClean } from "next-sanity";
import type { ReactNode } from "react";
import type { SectionStyle } from "@/sanity.types";
import { containerClassName } from "@/sections/containerClassName";

type Background = NonNullable<SectionStyle["background"]>;

const backgroundClassNames = {
  default: "",
  muted: "surface-muted",
  primary: "surface-primary",
} as const satisfies Record<Background, string>;

/** Applies a section's background and content width. */
const SectionShell = ({
  style,
  isCentered = false,
  className = "",
  children,
}: {
  style?: StegaBranded<SectionStyle> | null;
  /** Centres the content, instead of lining it up with the page heading. */
  isCentered?: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const { background, width } = stegaClean(style) ?? {};
  // Blog posts and projects set `--narrow-margin`, as their own text is centred
  const narrowClassName = `max-w-[46rem] ${isCentered ? "mx-auto" : "mx-(--narrow-margin,0)"}`;
  return (
    <section
      className={`py-10 ${backgroundClassNames[background ?? "default"]}`}
    >
      <div className={`${containerClassName(width)} ${className}`}>
        <div
          className={`${isCentered ? "text-center" : ""} ${width === "narrow" ? narrowClassName : ""}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
};
export default SectionShell;
