import { stegaClean } from "next-sanity";
import type { ReactNode } from "react";
import { resolveFileAsset } from "@/lib/sanity/fileUrl";
import type { BodyMark } from "@/lib/sanity/queries";

const FileLink = ({
  children,
  value,
}: {
  children: ReactNode;
  value?: BodyMark<"fileLink">;
}) => {
  const ref = value?.file?.asset?._ref;
  if (!ref) {
    return <span className="text-red-700">{children}</span>;
  }

  const { downloadUrl } = resolveFileAsset(ref, stegaClean(value.fileName));
  return <a href={downloadUrl}>{children}</a>;
};

export default FileLink;
