import { describe, expect, it } from "vitest";
import { parseEmbed } from "@/lib/embed";

describe("parseEmbed", () => {
  it.each([
    [
      '<iframe src="https://www.google.com/maps/embed?pb=!1m18&amp;hl=en" width="600" height="450" style="border:0;"></iframe>',
      "https://www.google.com/maps/embed?pb=!1m18&hl=en",
    ],
    [
      "https://www.google.com/maps/d/u/0/embed?mid=abc",
      "https://www.google.com/maps/d/u/0/embed?mid=abc",
    ],
    [
      "https://docs.google.com/forms/d/e/1FAIp-_x/viewform?usp=sharing",
      "https://docs.google.com/forms/d/e/1FAIp-_x/viewform?usp=sharing&embedded=true",
    ],
    [
      "https://calendar.google.com/calendar/embed?src=a%40example.com",
      "https://calendar.google.com/calendar/embed?src=a%40example.com",
    ],
    [
      "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZ-1",
      "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZ-1?gv=true",
    ],
    ["https://calendly.com/jane/intro", "https://calendly.com/jane/intro"],
    [
      "  https://tally.so/r/wAbC12  ",
      "https://tally.so/embed/wAbC12?transparentBackground=1",
    ],
    [
      "https://jane.typeform.com/to/aBc123",
      "https://jane.typeform.com/to/aBc123",
    ],
  ])("recognises %j", (pasted, src) => {
    expect(parseEmbed(pasted)).toStrictEqual({ src });
  });

  it("gives Spotify players their own height", () => {
    expect(
      parseEmbed("https://open.spotify.com/intl-de/track/4aawy?si=x"),
    ).toStrictEqual({
      src: "https://open.spotify.com/embed/track/4aawy",
      height: 352,
    });
  });

  it.each([
    [
      "https://soundcloud.com/jane-doe/first-track?si=abc",
      "https://soundcloud.com/jane-doe/first-track",
      166,
    ],
    [
      "https://soundcloud.com/jane-doe/sets/demos",
      "https://soundcloud.com/jane-doe/sets/demos",
      450,
    ],
    [
      '<iframe width="100%" height="166" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/293&amp;auto_play=true"></iframe>',
      "https://api.soundcloud.com/tracks/293",
      166,
    ],
  ])("shows SoundCloud %j", (pasted, track, height) => {
    const embed = parseEmbed(pasted);

    expect(embed?.height).toBe(height);
    expect([...new URL(embed?.src ?? "").searchParams.entries()]).toStrictEqual(
      [["url", track]],
    );
  });

  it.each([
    [
      '<iframe style="border: 0" src="https://bandcamp.com/EmbeddedPlayer/album=123/size=large/bgcol=ffffff/linkcol=0687f5/tracklist=false/" seamless></iframe>',
      "https://bandcamp.com/EmbeddedPlayer/album=123/size=large/tracklist=true/artwork=small/transparent=true/",
      340,
    ],
    [
      '<iframe src="https://bandcamp.com/EmbeddedPlayer/v=2/track=456/size=large/"></iframe>',
      "https://bandcamp.com/EmbeddedPlayer/track=456/size=large/tracklist=false/artwork=small/transparent=true/",
      120,
    ],
  ])("shows Bandcamp %j", (pasted, src, height) => {
    expect(parseEmbed(pasted)).toStrictEqual({ src, height });
  });

  it.each([
    null,
    "",
    "not an address",
    "https://example.com/form",
    "https://calendly.com.example.com/jane",
    "https://eviltypeform.com/to/abc",
    "http://calendly.com/jane",
    "javascript:alert(1)",
    '<iframe src="https://example.com"></iframe>',
    // Ordinary map links refuse to load inside another page
    "https://www.google.com/maps/place/Sydney",
    "https://maps.app.goo.gl/abc",
    "https://soundcloud.com/discover",
    "https://w.soundcloud.com/player/?url=https%3A//example.com/a/b",
    // Bandcamp pages don't say which player to show
    "https://jane.bandcamp.com/album/demos",
  ])("rejects %j", (pasted) => {
    expect(parseEmbed(pasted)).toBeNull();
  });
});
