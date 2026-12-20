import { stegaClean } from "@sanity/client/stega";

export type Address = {
  street?: string | null;
  city?: string | null;
  state?: string | null;
  postcode?: string | null;
  country?: string | null;
};

/** An address on one line, or `undefined` when it's empty. */
export const formatAddress = (address: Address | null | undefined) => {
  if (!address) {
    return;
  }
  const { street, city, state, postcode, country } = address;
  const locality = [city, state, postcode].filter(Boolean).join(" ");
  return [street, locality, country].filter(Boolean).join(", ") || undefined;
};

/** Opens an address in Google Maps, or the visitor's maps app on a phone. */
export const mapUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stegaClean(address))}`;
