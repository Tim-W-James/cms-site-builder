import { resolveFileAsset } from "@/lib/sanity/fileUrl";
import { fetchSharedFile } from "@/lib/sanity/queries";

/**
 * A stable address for a file managed under Files in the Studio, redirecting
 * to its current upload. Temporary (307), so browsers don't cache an old
 * version after the file is replaced.
 */
export const GET = async (
  _request: Request,
  { params }: RouteContext<"/files/[name]">,
) => {
  const { name } = await params;
  const ref = (await fetchSharedFile(name))?.asset?._ref;
  if (!ref) {
    return new Response("File not found", { status: 404 });
  }
  return Response.redirect(resolveFileAsset(ref).url, 307);
};
