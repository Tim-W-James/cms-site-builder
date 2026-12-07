import { stegaClean } from "next-sanity";
import type { ReactNode } from "react";
import type { BodyMark } from "@/lib/sanity/queries";
import { isWebUrl } from "@/lib/url";

const UrlLink = ({
  children,
  value,
}: {
  children: ReactNode;
  value?: BodyMark<"urlLink">;
}) => {
  const url = stegaClean(value?.url);
  if (!url) {
    return <span className="text-red-700">{children}</span>;
  }

  return (
    <a
      href={url}
      rel="noreferrer"
      target={value?.shouldUseNewTab && isWebUrl(url) ? "_blank" : "_self"}
      title={value?.hoverText}
    >
      {children}
    </a>
  );
};

export default UrlLink;
