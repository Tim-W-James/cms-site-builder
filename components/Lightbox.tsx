"use client";

import { ChevronLeftIcon } from "@sanity/icons/ChevronLeft";
import { ChevronRightIcon } from "@sanity/icons/ChevronRight";
import { CloseIcon } from "@sanity/icons/Close";
import { type ReactNode, useRef, useState } from "react";

type LightboxItem = {
  key: string;
  caption?: string | null;
  thumbnail: ReactNode;
  /** Only rendered, and so only downloaded, while it's open. */
  enlarged: ReactNode;
};

const controlClassName = "rounded-full bg-black/60 p-2 hover:bg-white/20";

/**
 * Thumbnails that open in a full-screen viewer. A modal `<dialog>` keeps focus
 * inside, closes on Escape and returns focus to the thumbnail.
 */
const Lightbox = ({
  items,
  className,
  itemClassName,
}: {
  items: LightboxItem[];
  className: string;
  itemClassName: string;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openItem = openIndex === null ? undefined : items[openIndex];

  /** Moves through the images, wrapping around at either end. */
  const move = (step: number) =>
    setOpenIndex((index) =>
      index === null ? null : (index + step + items.length) % items.length,
    );

  return (
    <>
      <ul className={className}>
        {items.map(({ key, caption, thumbnail }, index) => (
          <li className={itemClassName} key={key}>
            <figure>
              <button
                className="block w-full cursor-zoom-in overflow-hidden rounded-lg transition-opacity hover:opacity-90"
                onClick={() => {
                  setOpenIndex(index);
                  dialogRef.current?.showModal();
                }}
                type="button"
              >
                <span className="sr-only">Enlarge image</span>
                {thumbnail}
              </button>
              {caption ? (
                <figcaption className="mt-2 text-muted-foreground text-sm">
                  {caption}
                </figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Enlarged image"
        className="m-0 size-full max-h-none max-w-none bg-black/90 text-white backdrop:bg-transparent"
        onClick={(event) => {
          // Anywhere but the image and controls
          if (
            event.target instanceof Element &&
            !event.target.closest("img, button, figcaption")
          ) {
            dialogRef.current?.close();
          }
        }}
        onClose={() => setOpenIndex(null)}
        onKeyDown={({ key }) => {
          if (key === "ArrowLeft") {
            move(-1);
          } else if (key === "ArrowRight") {
            move(1);
          }
        }}
        ref={dialogRef}
      >
        <button
          className={`${controlClassName} absolute top-4 right-4 z-10`}
          onClick={() => dialogRef.current?.close()}
          type="button"
        >
          <span className="sr-only">Close</span>
          <CloseIcon aria-hidden="true" className="size-8" />
        </button>
        {openItem ? (
          <figure
            className="flex size-full flex-col items-center justify-center gap-3 p-4"
            key={openItem.key}
          >
            {openItem.enlarged}
            {openItem.caption ? (
              <figcaption className="text-center">
                {openItem.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : null}
        {items.length > 1 ? (
          <>
            <button
              className={`${controlClassName} absolute top-1/2 left-4 -translate-y-1/2`}
              onClick={() => move(-1)}
              type="button"
            >
              <span className="sr-only">Previous image</span>
              <ChevronLeftIcon aria-hidden="true" className="size-8" />
            </button>
            <button
              className={`${controlClassName} absolute top-1/2 right-4 -translate-y-1/2`}
              onClick={() => move(1)}
              type="button"
            >
              <span className="sr-only">Next image</span>
              <ChevronRightIcon aria-hidden="true" className="size-8" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
};
export default Lightbox;
