import { type LinkTarget, resolveLink } from "@/lib/link";
import { socialPlatformTitle } from "@/lib/socialPlatforms";

export type ContactLink = { key: string; label: string; to: LinkTarget };

type ContactDetails = {
  email?: string | null;
  phone?: string | null;
  socialLinks?:
    | { _key: string; platform?: string | null; url?: string | null }[]
    | null;
};

/** Email, phone and social profiles from Settings, as links in that order. */
export const toContactLinks = ({
  email,
  phone,
  socialLinks,
}: ContactDetails): ContactLink[] => {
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
