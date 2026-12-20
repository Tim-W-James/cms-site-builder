export type Embed = {
  src: string;
  /** For players with a fixed size, in place of the editor's choice. */
  height?: number;
};

type EmbedProvider = {
  name: string;
  /** The embed for an address on the provider's site, or `null` if it can't be embedded. */
  toEmbed: (url: URL) => Embed | null;
};

const mapEmbedPath = /^\/maps\/(?:d\/(?:u\/\d+\/)?)?embed$/u;
const googleFormPath = /^\/forms\/d\/e\/[\w-]+\/viewform$/u;
const appointmentSchedulePath =
  /^\/calendar\/(?:u\/\d+\/)?appointments\/schedules\/[\w-]+$/u;
const tallyPath = /^\/(?:r|embed)\/(\w+)$/u;
const typeformPath = /^\/to\/\w+$/u;
// Shared addresses can start with a language, e.g. /intl-de/track/…
const spotifyPath =
  /^\/(?:intl-[a-z]+\/|embed\/)?(album|artist|episode|playlist|show|track)\/(\w+)$/u;

const spotifyHeight = 352;

const soundCloudPath = /^\/[\w-]+\/(?:sets\/)?[\w-]+(?:\/s-\w+)?\/?$/u;
const soundCloudSubdomain = /^(?:www|m)\./u;
const soundCloudHosts = new Set(["soundcloud.com", "api.soundcloud.com"]);
const soundCloudListPattern = /\/(?:sets|playlists)\//u;
const bandcampPath =
  /^\/EmbeddedPlayer\/(?:v=\d+\/)?(?<type>album|track)=(?<id>\d+)(?:\/|$)/u;

const trackHeight = 166;
const playlistHeight = 450;
const bandcampTrackHeight = 120;
const bandcampAlbumHeight = 340;

const parseUrl = (value: string | null) => {
  try {
    return value ? new URL(value) : null;
  } catch {
    return null;
  }
};

const withParams = (url: URL, params: Record<string, string>) => {
  const result = new URL(url);
  for (const [name, value] of Object.entries(params)) {
    result.searchParams.set(name, value);
  }
  return result.href;
};

const googleMaps: EmbedProvider = {
  name: "Google Maps",
  toEmbed: ({ hostname, pathname, href }) =>
    (hostname === "www.google.com" || hostname === "google.com") &&
    mapEmbedPath.test(pathname)
      ? { src: href }
      : null,
};

const googleForms: EmbedProvider = {
  name: "Google Forms",
  toEmbed: (url) =>
    url.hostname === "docs.google.com" && googleFormPath.test(url.pathname)
      ? { src: withParams(url, { embedded: "true" }) }
      : null,
};

const googleCalendar: EmbedProvider = {
  name: "Google Calendar",
  toEmbed: (url) => {
    if (url.hostname !== "calendar.google.com") {
      return null;
    }
    if (url.pathname === "/calendar/embed") {
      return { src: url.href };
    }
    return appointmentSchedulePath.test(url.pathname)
      ? { src: withParams(url, { gv: "true" }) }
      : null;
  },
};

const calendly: EmbedProvider = {
  name: "Calendly",
  toEmbed: (url) =>
    url.hostname === "calendly.com" && url.pathname !== "/"
      ? { src: url.href }
      : null,
};

const tally: EmbedProvider = {
  name: "Tally",
  toEmbed: ({ hostname, pathname }) => {
    const id = tallyPath.exec(pathname)?.[1];
    return hostname === "tally.so" && id
      ? { src: `https://tally.so/embed/${id}?transparentBackground=1` }
      : null;
  },
};

const typeform: EmbedProvider = {
  name: "Typeform",
  toEmbed: ({ hostname, pathname, href }) =>
    hostname.endsWith(".typeform.com") && typeformPath.test(pathname)
      ? { src: href }
      : null,
};

const spotify: EmbedProvider = {
  name: "Spotify",
  toEmbed: ({ hostname, pathname }) => {
    const [, type, id] = spotifyPath.exec(pathname) ?? [];
    return hostname === "open.spotify.com" && type && id
      ? {
          src: `https://open.spotify.com/embed/${type}/${id}`,
          height: spotifyHeight,
        }
      : null;
  },
};

/** Embed code names the track in a `url` parameter; links are the track itself. */
const soundCloud: EmbedProvider = {
  name: "SoundCloud",
  toEmbed: (url) => {
    const isPlayer =
      url.hostname === "w.soundcloud.com" && url.pathname === "/player/";
    const track = isPlayer ? parseUrl(url.searchParams.get("url")) : url;
    const host = track?.hostname.replace(soundCloudSubdomain, "");
    if (
      !(
        track &&
        host &&
        soundCloudHosts.has(host) &&
        (isPlayer || soundCloudPath.test(track.pathname))
      )
    ) {
      return null;
    }
    const src = new URL("https://w.soundcloud.com/player/");
    src.searchParams.set(
      "url",
      isPlayer ? track.href : `https://soundcloud.com${track.pathname}`,
    );
    return {
      src: src.href,
      height: soundCloudListPattern.test(track.pathname)
        ? playlistHeight
        : trackHeight,
    };
  },
};

/** Only embed code works, as links don't contain the number the player needs. */
const bandcamp: EmbedProvider = {
  name: "Bandcamp",
  toEmbed: ({ hostname, pathname }) => {
    const { type, id } = bandcampPath.exec(pathname)?.groups ?? {};
    if (hostname !== "bandcamp.com" || !type || !id) {
      return null;
    }
    const isAlbum = type === "album";
    return {
      src: `https://bandcamp.com/EmbeddedPlayer/${type}=${id}/size=large/tracklist=${isAlbum}/artwork=small/transparent=true/`,
      height: isAlbum ? bandcampAlbumHeight : bandcampTrackHeight,
    };
  },
};

/**
 * Services an editor can embed. Only these are allowed, as an embed can run
 * its own code inside the page.
 */
const embedProviders = [
  googleMaps,
  googleForms,
  googleCalendar,
  calendly,
  tally,
  typeform,
  spotify,
  soundCloud,
  bandcamp,
];

export const embedProviderNames = embedProviders.map(({ name }) => name);

const iframeSource = /<iframe[^>]*\ssrc=["']([^"']+)["']/iu;

/** The address in pasted text, which can be embed code or just an address. */
const readUrl = (pasted: string) => {
  const source = iframeSource.exec(pasted)?.[1]?.replaceAll("&amp;", "&");
  try {
    const url = new URL(source ?? pasted.trim());
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
};

/** Identifies an allowed embed from the address or embed code an editor pastes. */
export const parseEmbed = (pasted: string | null | undefined): Embed | null => {
  const url = pasted ? readUrl(pasted) : null;
  if (!url) {
    return null;
  }
  for (const { toEmbed } of embedProviders) {
    const embed = toEmbed(url);
    if (embed) {
      return embed;
    }
  }
  return null;
};
