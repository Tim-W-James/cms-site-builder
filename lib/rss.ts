export type FeedItem = {
  title: string;
  url: string;
  publishedAt: string;
  description?: string | null;
};

const xmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};
const xmlSpecialCharacters = /[&<>"']/gu;

const escapeXml = (text: string) =>
  text.replace(
    xmlSpecialCharacters,
    (character) => xmlEntities[character] ?? character,
  );

const element = (name: string, text: string) =>
  `<${name}>${escapeXml(text)}</${name}>`;

/** An RSS 2.0 feed, so readers and email tools can follow new posts. */
export const buildRssFeed = ({
  title,
  description,
  siteUrl,
  feedUrl,
  items,
}: {
  title: string;
  description: string;
  siteUrl: string;
  feedUrl: string;
  items: FeedItem[];
}) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    element("title", title),
    element("link", siteUrl),
    element("description", description),
    `<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>`,
    ...items.map((item) =>
      [
        "<item>",
        element("title", item.title),
        element("link", item.url),
        `<guid isPermaLink="true">${escapeXml(item.url)}</guid>`,
        element("pubDate", new Date(item.publishedAt).toUTCString()),
        item.description ? element("description", item.description) : "",
        "</item>",
      ].join(""),
    ),
    "</channel>",
    "</rss>",
  ].join("\n");
