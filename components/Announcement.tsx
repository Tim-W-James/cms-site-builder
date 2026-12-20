import AnnouncementBar from "@/components/AnnouncementBar";
import SmartLink from "@/components/SmartLink";
import { toLinkEntries } from "@/lib/navigation";
import type { AnnouncementData } from "@/lib/sanity/queries";

const backgroundClassNames = {
  primary: "surface-primary",
  muted: "surface-muted border-b",
} as const satisfies Record<
  NonNullable<AnnouncementData["background"]>,
  string
>;

/**
 * The site-wide announcement, if one is switched on. Previews show it outside
 * its schedule too, so editors always see what they're editing.
 */
const Announcement = ({
  announcement,
  isDraftMode,
}: {
  announcement: AnnouncementData | null;
  isDraftMode: boolean;
}) => {
  if (!(announcement?.isEnabled && announcement.message)) {
    return null;
  }

  const { message, links, background, isDismissible, _updatedAt } =
    announcement;
  const [link] = (links ?? []).flatMap(toLinkEntries);
  return (
    <AnnouncementBar
      className={backgroundClassNames[background ?? "primary"]}
      dismissalId={isDismissible ? _updatedAt : undefined}
      endsAt={announcement.endsAt}
      isPreview={isDraftMode}
      startsAt={announcement.startsAt}
    >
      {message}
      {link ? (
        <>
          {" "}
          <SmartLink className="font-semibold underline" to={link.to}>
            {link.label}
          </SmartLink>
        </>
      ) : null}
    </AnnouncementBar>
  );
};
export default Announcement;
