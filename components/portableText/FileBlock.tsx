import { stegaClean } from "next-sanity";
import { resolveFileAsset } from "@/lib/sanity/fileUrl";
import type { RichTextType } from "@/lib/sanity/queries";

const FileBlock = ({ value }: { value: RichTextType<"fileBlock"> }) => {
  const ref = value.file?.asset?._ref;
  if (!ref) {
    return null;
  }

  const title = stegaClean(value.title);
  const { extension, url, downloadUrl } = resolveFileAsset(ref, title);
  return (
    <div>
      {extension === "pdf" && value.showPreview ? (
        // biome-ignore lint/nursery/useIframeSandbox: browsers refuse to render PDFs in sandboxed iframes
        <iframe
          className="h-[80vh] w-full rounded-md border"
          src={url}
          title={title || "PDF"}
        />
      ) : null}
      <p>
        <a href={downloadUrl}>{`Download ${title || "file"}.${extension}`}</a>
      </p>
    </div>
  );
};
export default FileBlock;
