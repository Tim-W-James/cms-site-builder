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
  ])("rejects %j", (pasted) => {
    expect(parseEmbed(pasted)).toBeNull();
  });
});
