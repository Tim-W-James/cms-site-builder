export type Video =
  | { provider: "youtube"; id: string }
  | {
      provider: "vimeo";
      id: string;
      /** The code in an unlisted video's address, needed to play it. */
      hash?: string;
    };

/** The shapes a video can be shown in, in the order editors see them. */
export const videoShapes = [
  { title: "Widescreen (16:9)", value: "widescreen" },
  { title: "Cinema (2.39:1)", value: "cinema" },
  { title: "Square", value: "square" },
  { title: "Vertical (9:16), e.g. Shorts", value: "vertical" },
] as const;

export type VideoShape = (typeof videoShapes)[number]["value"];

const youTubeIdPattern = /^[\w-]{11}$/u;
const vimeoIdPattern = /^\d+$/u;
// An unlisted video's code follows its number, e.g. /76979871/a1b2c3d4e5
const vimeoUnlistedPath =
  /^\/(?:manage\/videos\/)?(?<id>\d+)\/(?<hash>[\da-f]+)\/?$/u;
const vimeoHashPattern = /^[\da-f]+$/u;
const youTubeHosts = new Set(["youtube.com", "m.youtube.com", "youtu.be"]);
const wwwPrefix = /^www\./u;

const parseUrl = (url: string) => {
  try {
    return new URL(url);
  } catch {
    return null;
  }
};

const youTubeId = (host: string, { pathname, searchParams }: URL) => {
  if (host === "youtu.be") {
    return pathname.slice(1);
  }
  const [, first, second] = pathname.split("/");
  return first === "watch"
    ? searchParams.get("v")
    : first === "shorts" || first === "embed" || first === "live"
      ? second
      : null;
};

const parseVimeoUrl = ({ pathname, searchParams }: URL): Video | null => {
  const unlisted = vimeoUnlistedPath.exec(pathname)?.groups;
  const id = unlisted?.id ?? pathname.split("/").findLast(Boolean);
  if (!(id && vimeoIdPattern.test(id))) {
    return null;
  }
  const hash = unlisted?.hash ?? searchParams.get("h");
  return hash && vimeoHashPattern.test(hash)
    ? { provider: "vimeo", id, hash }
    : { provider: "vimeo", id };
};

/** Identifies a YouTube or Vimeo video from the address an editor pastes. */
export const parseVideoUrl = (url: string | null | undefined): Video | null => {
  const parsed = url ? parseUrl(url) : null;
  if (!parsed) {
    return null;
  }

  const host = parsed.hostname.replace(wwwPrefix, "");
  if (youTubeHosts.has(host)) {
    const id = youTubeId(host, parsed);
    return id && youTubeIdPattern.test(id) ? { provider: "youtube", id } : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    return parseVimeoUrl(parsed);
  }
  return null;
};

/** The privacy-friendly embed address for a video, set to play on load. */
export const videoEmbedUrl = (video: Video) =>
  video.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`
    : `https://player.vimeo.com/video/${video.id}?autoplay=1&dnt=1${video.hash ? `&h=${video.hash}` : ""}`;

/** A thumbnail for YouTube videos; Vimeo needs an API call, so it has none. */
export const videoThumbnailUrl = (video: Video) =>
  video.provider === "youtube"
    ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
    : undefined;
