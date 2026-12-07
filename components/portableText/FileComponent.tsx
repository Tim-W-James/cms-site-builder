import { stegaClean } from "next-sanity";
import { resolveFileAsset } from "@/lib/sanity/fileUrl";
import type { BodyType } from "@/lib/sanity/queries";

const FileComponent = ({ value }: { value: BodyType<"embeddedFile"> }) => {
  const { file, shouldRenderPdf, pdfHeight } = value;
  if (!file?.asset) {
    return <span className="text-red-700">Please specify a valid file</span>;
  }

  const fileName = stegaClean(value.fileName);
  const { extension, url, downloadUrl } = resolveFileAsset(
    file.asset._ref,
    fileName,
  );
  return extension === "pdf" && shouldRenderPdf ? (
    // biome-ignore lint/nursery/useIframeSandbox: browsers refuse to render PDFs in sandboxed iframes
    <iframe
      height={pdfHeight}
      src={url}
      title={fileName || "PDF"}
      width="100%"
    />
  ) : (
    <p>
      <a href={downloadUrl}>{`${fileName || "file"}.${extension}`}</a>
    </p>
  );
};

export default FileComponent;
