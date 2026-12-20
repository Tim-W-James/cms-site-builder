import { stegaClean } from "@sanity/client/stega";

/** The look of a button, without its layout or padding. */
export const buttonClassName = (variant?: string | null) =>
  `type-button rounded-md transition-opacity hover:opacity-85 ${
    stegaClean(variant) === "outline"
      ? "border-2 border-primary text-primary"
      : "bg-primary text-primary-foreground"
  }`;
