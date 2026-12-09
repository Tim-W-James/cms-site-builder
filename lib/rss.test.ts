import { describe, expect, it } from "vitest";
import { buildRssFeed } from "@/lib/rss";

const feed = (items: Parameters<typeof buildRssFeed>[0]["items"]) =>
  buildRssFeed({
    title: "Jane's Blog",
    description: "Notes & news",
    siteUrl: "https://jane.com",
    feedUrl: "https://jane.com/blog/rss.xml",
    items,
  });

describe("buildRssFeed", () => {
  it("describes the channel with escaped text", () => {
    const xml = feed([]);

    expect(xml).toContain("<title>Jane&apos;s Blog</title>");
    expect(xml).toContain("<description>Notes &amp; news</description>");
    expect(xml).toContain(
      '<atom:link href="https://jane.com/blog/rss.xml" rel="self" type="application/rss+xml"/>',
    );
  });

  it("lists each post with its address and publish date", () => {
    const xml = feed([
      {
        title: "<Hello>",
        url: "https://jane.com/blog/hello",
        publishedAt: "2026-03-01",
        description: "First post",
      },
    ]);

    expect(xml).toContain(
      '<item><title>&lt;Hello&gt;</title><link>https://jane.com/blog/hello</link><guid isPermaLink="true">https://jane.com/blog/hello</guid><pubDate>Sun, 01 Mar 2026 00:00:00 GMT</pubDate><description>First post</description></item>',
    );
  });

  it("omits a missing description", () => {
    const xml = feed([
      {
        title: "Hi",
        url: "https://jane.com/blog/hi",
        publishedAt: "2026-03-01",
      },
    ]);

    expect(xml).toContain(
      "<pubDate>Sun, 01 Mar 2026 00:00:00 GMT</pubDate></item>",
    );
  });
});
