import { cacheLife } from "next/cache";
import SmartLink from "@/components/SmartLink";
import { type LinkTarget, resolveLink } from "@/lib/link";
import type { Settings } from "@/lib/sanity/queries";
import { socialPlatformTitle } from "@/lib/socialPlatforms";

// biome-ignore lint/suspicious/useAwait: "use cache" functions must be async
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

type ContactLink = { key: string; label: string; to: LinkTarget };

const toContactLinks = ({
  email,
  phone,
  socialLinks,
}: Settings): ContactLink[] => {
  const emailTarget = resolveLink({ type: "email", email });
  const phoneTarget = resolveLink({ type: "phone", phone });
  return [
    ...(email && emailTarget
      ? [{ key: "email", label: email, to: emailTarget }]
      : []),
    ...(phone && phoneTarget
      ? [{ key: "phone", label: phone, to: phoneTarget }]
      : []),
    ...(socialLinks ?? []).flatMap(({ _key, platform, url }) => {
      const to = resolveLink({ type: "url", url, openInNewTab: true });
      return to
        ? [{ key: _key, label: socialPlatformTitle(platform), to }]
        : [];
    }),
  ];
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
