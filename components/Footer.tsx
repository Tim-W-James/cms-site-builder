import { cacheLife } from "next/cache";
import MenuIcon from "@/components/MenuIcon";
import SmartLink from "@/components/SmartLink";
import { toContactLinks } from "@/lib/contactLinks";
import { toLinkEntries } from "@/lib/navigation";
import type { Settings } from "@/lib/sanity/queries";

// biome-ignore lint/suspicious/useAwait: "use cache" functions must be async
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

/**
 * Stays on screen while the page scrolls. The height limit keeps a long footer
 * from covering the page on small screens.
 */
const stickyClassName = (hasTabBar: boolean) =>
  `sticky bottom-0 max-h-[40dvh] overflow-y-auto py-3 ${hasTabBar ? "max-lg:bottom-16" : ""}`;

const Footer = async ({
  siteTitle,
  settings,
  hasTabBar,
}: {
  siteTitle: string;
  settings: Settings;
  /** Whether a tab bar is fixed to the bottom of small screens. */
  hasTabBar: boolean;
}) => {
  const year = await getCurrentYear();
  const contactLinks = toContactLinks(settings);
  const footerLinks = (settings.footerLinks ?? []).flatMap(toLinkEntries);
  return (
    <footer
      className={`mt-8 border-t bg-muted ${settings.isFooterSticky ? stickyClassName(hasTabBar) : "py-6"}`}
    >
      <div className="site-container flex flex-col gap-x-6 gap-y-3 text-muted-foreground text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p>
          © {year} {siteTitle}
          {settings.footerText ? ` · ${settings.footerText}` : null}
        </p>
        {footerLinks.length > 0 ? (
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {footerLinks.map(({ key, label, icon, to }) => (
                <li key={key}>
                  <SmartLink
                    className="flex items-center gap-1 hover:text-foreground"
                    to={to}
                  >
                    {icon ? <MenuIcon className="size-5" name={icon} /> : null}
                    {label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        {contactLinks.length > 0 ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {contactLinks.map(({ key, label, to }) => (
              <li key={key}>
                <SmartLink className="hover:text-foreground" to={to}>
                  {label}
                </SmartLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </footer>
  );
};
export default Footer;
