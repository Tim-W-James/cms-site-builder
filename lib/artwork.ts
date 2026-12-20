/** Whether a work of art can be bought, in the order editors see the options. */
export const artworkAvailabilities = [
  { title: "Available", value: "available" },
  { title: "Reserved", value: "reserved" },
  { title: "Sold", value: "sold" },
] as const;

export type ArtworkAvailability =
  (typeof artworkAvailabilities)[number]["value"];

const availabilityTitles: ReadonlyMap<string, string> = new Map(
  artworkAvailabilities.map(({ value, title }) => [value, title]),
);

export const artworkAvailabilityTitle = (
  availability: string | null | undefined,
) => (availability ? availabilityTitles.get(availability) : undefined);

/** What an editor can say about a gallery image. The rest is for works of art. */
export type ImageCaption = {
  caption?: string | null;
  title?: string | null;
  medium?: string | null;
  dimensions?: string | null;
  availability?: string | null;
};

/** Whether there's anything to show under a gallery image. */
export const hasCaption = ({
  caption,
  title,
  medium,
  dimensions,
  availability,
}: ImageCaption) =>
  Boolean(caption || title || medium || dimensions || availability);
