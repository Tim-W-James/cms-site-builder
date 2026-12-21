import type { SectionStyle } from "@/sanity.types";

type Width = NonNullable<SectionStyle["width"]>;

/**
 * Full-width pages set `--page-width`. Narrow content has the same bounds as
 * normal, so their left edges line up; `SectionShell` shortens its lines.
 */
const widthClassNames = {
  narrow: "max-w-(--page-width,64rem)",
  normal: "max-w-(--page-width,64rem)",
  wide: "max-w-(--page-width,80rem)",
  full: "max-w-none",
} as const satisfies Record<Width, string>;

/** The horizontal bounds of a section, or of something in line with it. */
export const containerClassName = (width: Width | null | undefined) =>
  `mx-auto w-full px-4 ${widthClassNames[width ?? "normal"]}`;
