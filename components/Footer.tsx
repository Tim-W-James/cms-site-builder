import { cacheLife } from "next/cache";
import MenuIcon from "@/components/MenuIcon";
import SmartLink from "@/components/SmartLink";
import { toPlacedContactLinks } from "@/lib/contactLinks";
import { toLinkEntries } from "@/lib/navigation";
import type { Settings } from "@/lib/sanity/queries";

// biome-ignore lint/suspicious/useAwait: "use cache" functions must be async
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

/**
 * Stays on screen while the page scrolls, except on small screens, where the
 * footer's stacked rows would cover too much of the page.
 */
const stickyClassName =
  "lg:sticky lg:bottom-0 lg:max-h-[40dvh] lg:overflow-y-auto lg:py-3";

const Footer = async ({
  siteTitle,
  settings,
}: {
  siteTitle: string;
  settings: Settings;
}) => {
  const year = await getCurrentYear();
  const contactLinks = toPlacedContactLinks(settings, "footer");
  const footerLinks = (settings.footerLinks ?? []).flatMap(toLinkEntries);
  return (
    <footer
      className={`mt-8 border-t bg-muted py-6 ${settings.isFooterSticky ? stickyClassName : ""}`}
    >
      <div className="frame-container flex flex-col gap-x-12 gap-y-3 text-muted-foreground text-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-1">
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
                      {icon ? (
                        <MenuIcon className="size-5" name={icon} />
                      ) : null}
                      {label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
        {contactLinks.length > 0 ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 lg:justify-end">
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
