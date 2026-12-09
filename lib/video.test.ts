import { describe, expect, it } from "vitest";
import { parseVideoUrl, videoEmbedUrl } from "@/lib/video";

describe("parseVideoUrl", () => {
  it.each([
    ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://youtube.com/watch?v=dQw4w9WgXcQ&t=42s", "dQw4w9WgXcQ"],
    ["https://youtu.be/dQw4w9WgXcQ?si=abc", "dQw4w9WgXcQ"],
    ["https://www.youtube.com/shorts/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://www.youtube.com/embed/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://m.youtube.com/watch?v=dQw4w9WgXcQ", "dQw4w9WgXcQ"],
  ])("recognises YouTube address %j", (url, id) => {
    expect(parseVideoUrl(url)).toStrictEqual({ provider: "youtube", id });
  });

  it.each([
    ["https://vimeo.com/76979871", "76979871"],
    ["https://player.vimeo.com/video/76979871", "76979871"],
  ])("recognises Vimeo address %j", (url, id) => {
    expect(parseVideoUrl(url)).toStrictEqual({ provider: "vimeo", id });
  });

  it.each([
    null,
    "",
    "not a url",
    "https://example.com/watch?v=dQw4w9WgXcQ",
    "https://www.youtube.com/channel/UC123",
    "https://vimeo.com/channels/staffpicks",
  ])("rejects %j", (url) => {
    expect(parseVideoUrl(url)).toBeNull();
  });
});

describe("videoEmbedUrl", () => {
  it.each([
    [
      { provider: "youtube", id: "dQw4w9WgXcQ" } as const,
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    ],
    [
      { provider: "vimeo", id: "76979871" } as const,
      "https://player.vimeo.com/video/76979871?autoplay=1&dnt=1",
    ],
  ])("builds the embed address for %j", (video, expected) => {
    expect(videoEmbedUrl(video)).toBe(expected);
  });
});
