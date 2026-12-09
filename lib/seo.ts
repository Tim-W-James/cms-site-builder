/**
 * The browser tab and search result title. Pages are suffixed with the
 * website name; the home page uses its search title or the website name.
 */
export const documentTitle = ({
  siteTitle,
  seoTitle,
  pageTitle,
  isHome,
}: {
  siteTitle: string;
  seoTitle?: string | null;
  pageTitle?: string | null;
  isHome: boolean;
}) =>
  isHome
    ? (seoTitle ?? siteTitle)
    : `${seoTitle ?? pageTitle ?? siteTitle} | ${siteTitle}`;

/**
 * Shortens text the way search results do, at a word boundary with an
 * ellipsis. An approximation: Google truncates by pixel width.
 */
export const truncateSnippet = (text: string, maxLength: number) => {
  if (text.length <= maxLength) {
    return text;
  }
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()} …`;
};

const metaContentPattern = /content=["']([^"']+)["']/iu;

/**
 * The verification code from what an editor pastes from Google Search
 * Console, which may be the whole `<meta>` tag or just its `content` value.
 */
export const extractVerificationToken = (pasted: string | null | undefined) => {
  const trimmed = pasted?.trim();
  if (!trimmed) {
    return;
  }
  return trimmed.match(metaContentPattern)?.[1] ?? trimmed;
};
