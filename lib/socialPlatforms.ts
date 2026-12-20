/** Social platforms an editor can link to from Settings. */
export const socialPlatforms = [
  { title: "LinkedIn", value: "linkedin" },
  { title: "GitHub", value: "github" },
  { title: "Instagram", value: "instagram" },
  { title: "Facebook", value: "facebook" },
  { title: "YouTube", value: "youtube" },
  { title: "TikTok", value: "tiktok" },
  { title: "X (Twitter)", value: "x" },
  { title: "Bluesky", value: "bluesky" },
  { title: "Mastodon", value: "mastodon" },
  { title: "Threads", value: "threads" },
  { title: "WhatsApp", value: "whatsapp" },
  { title: "Pinterest", value: "pinterest" },
  { title: "Behance", value: "behance" },
  { title: "Dribbble", value: "dribbble" },
  { title: "Vimeo", value: "vimeo" },
  { title: "Spotify", value: "spotify" },
  { title: "SoundCloud", value: "soundcloud" },
  { title: "Other website", value: "website" },
] as const;

const platformTitles: ReadonlyMap<string, string> = new Map(
  socialPlatforms.map(({ title, value }) => [value, title]),
);

/** The display name of a platform, e.g. "LinkedIn" for `linkedin`. */
export const socialPlatformTitle = (platform: string | null | undefined) =>
  (platform && platformTitles.get(platform)) ?? "Website";
