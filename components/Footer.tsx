import { cacheLife } from "next/cache";
import SmartLink from "@/components/SmartLink";
import { toContactLinks } from "@/lib/contactLinks";
import type { Settings } from "@/lib/sanity/queries";

// biome-ignore lint/suspicious/useAwait: "use cache" functions must be async
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

const Footer = async ({
  siteTitle,
  settings,
}: {
  siteTitle: string;
  settings: Settings;
}) => {
  const year = await getCurrentYear();
  const contactLinks = toContactLinks(settings);
  return (
    <footer className="mt-8 border-t bg-muted py-6">
      <div className="site-container flex flex-col gap-3 text-muted-foreground text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteTitle}
          {settings.footerText ? ` · ${settings.footerText}` : null}
        </p>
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
