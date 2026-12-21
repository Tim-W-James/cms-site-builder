import { PublishIcon } from "@sanity/icons/Publish";
import { Button, useMediaIndex } from "@sanity/ui";
import { lazy, Suspense, useState } from "react";

// The Studio internals it imports would otherwise load before the login screen
const PublishAllDialog = lazy(
  () => import("@/plugins/publishAll/PublishAllDialog"),
);

/** The first Sanity UI breakpoint index with room for the label: 900px. */
const wideScreenIndex = 3;
const label = "Publish all";

/** Opens a review of every unpublished change, to publish them together. */
const PublishAllButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isWideScreen = useMediaIndex() >= wideScreenIndex;
  return (
    <>
      <Button
        aria-label={label}
        fontSize={1}
        icon={PublishIcon}
        mode="ghost"
        onClick={() => setIsOpen(true)}
        padding={2}
        text={isWideScreen ? label : undefined}
        title="Review and publish every unpublished change at once."
      />
      {isOpen ? (
        <Suspense fallback={null}>
          <PublishAllDialog onClose={() => setIsOpen(false)} />
        </Suspense>
      ) : null}
    </>
  );
};
export default PublishAllButton;
