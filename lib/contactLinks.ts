import { stegaClean } from "@sanity/client/stega";
import { type Address, formatAddress, mapUrl } from "@/lib/address";
import { isPlacedIn } from "@/lib/contactPlacement";
import { type LinkTarget, resolveLink } from "@/lib/link";
import { socialPlatformTitle } from "@/lib/socialPlatforms";

export type ContactLink = { key: string; label: string; to: LinkTarget };

type ContactDetails = {
  email?: string | null;
  emailPlacement?: string | null;
  phone?: string | null;
  phonePlacement?: string | null;
  address?: Address | null;
  addressPlacement?: string | null;
  socialLinks?:
    | {
        _key: string;
        platform?: string | null;
        /** Names a website that isn't one of the platforms. */
        label?: string | null;
        url?: string | null;
        placement?: string | null;
      }[]
    | null;
};

/** Email, phone, address and social profiles from Settings, as links in that order. */
export const toContactLinks = ({
  email,
  phone,
  address,
  socialLinks,
}: ContactDetails): ContactLink[] => {
  const emailTarget = resolveLink({ type: "email", email });
  const phoneTarget = resolveLink({ type: "phone", phone });
  const addressLabel = formatAddress(address);
  const addressTarget = addressLabel
    ? resolveLink({
        type: "url",
        url: mapUrl(addressLabel),
        openInNewTab: true,
      })
    : null;
  return [
    ...(email && emailTarget
      ? [{ key: "email", label: email, to: emailTarget }]
      : []),
    ...(phone && phoneTarget
      ? [{ key: "phone", label: phone, to: phoneTarget }]
      : []),
    ...(addressLabel && addressTarget
      ? [{ key: "address", label: addressLabel, to: addressTarget }]
      : []),
    ...(socialLinks ?? []).flatMap(({ _key, platform, label, url }) => {
      const platformName = stegaClean(platform);
      const to = resolveLink({ type: "url", url, openInNewTab: true });
      return to
        ? [
            {
              key: _key,
              label:
                platformName === "website"
                  ? label || "Website"
                  : socialPlatformTitle(platformName),
              to,
            },
          ]
        : [];
    }),
  ];
};

/** The contact links an editor chose to show in the footer or above the menu. */
export const toPlacedContactLinks = (
  { email, phone, address, socialLinks, ...placements }: ContactDetails,
  place: Parameters<typeof isPlacedIn>[1],
): ContactLink[] =>
  toContactLinks({
    email: isPlacedIn(placements.emailPlacement, place) ? email : null,
    phone: isPlacedIn(placements.phonePlacement, place) ? phone : null,
    address: isPlacedIn(placements.addressPlacement, place) ? address : null,
    socialLinks: socialLinks?.filter(({ placement }) =>
      isPlacedIn(placement, place),
    ),
  });
