import { publicEnv } from "@/lib/env/public";

const filesBaseUrl = `https://cdn.sanity.io/files/${publicEnv.projectId}/${publicEnv.dataset}`;

/** Resolves a Sanity file asset reference (`file-<id>-<ext>`) to CDN URLs. */
export const resolveFileAsset = (ref: string, fileName?: string) => {
  const [, id, extension] = ref.split("-");
  const url = `${filesBaseUrl}/${id}.${extension}`;
  const downloadName = `${fileName ? encodeURIComponent(fileName) : id}.${extension}`;
  return { extension, url, downloadUrl: `${url}?dl=${downloadName}` };
};
