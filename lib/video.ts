export type Video =
  | { provider: "youtube"; id: string }
  | { provider: "vimeo"; id: string };

const youTubeIdPattern = /^[\w-]{11}$/u;
const vimeoIdPattern = /^\d+$/u;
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
    const id = parsed.pathname.split("/").findLast(Boolean);
    return id && vimeoIdPattern.test(id) ? { provider: "vimeo", id } : null;
  }
  return null;
};

/** The privacy-friendly embed address for a video, set to play on load. */
export const videoEmbedUrl = (video: Video) =>
  video.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`
    : `https://player.vimeo.com/video/${video.id}?autoplay=1&dnt=1`;

/** A thumbnail for YouTube videos; Vimeo needs an API call, so it has none. */
export const videoThumbnailUrl = (video: Video) =>
  video.provider === "youtube"
    ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
    : undefined;
