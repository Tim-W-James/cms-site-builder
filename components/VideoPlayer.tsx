"use client";

import { type ReactNode, useState } from "react";

/**
 * Shows a cover with a play button, loading the video player only when
 * clicked. Embedded players are heavy and set cookies, so pages stay fast
 * and private until a visitor chooses to watch.
 */
const VideoPlayer = ({
  src,
  title,
  cover,
  className,
}: {
  src: string;
  title: string;
  /** Fills the player until it's clicked. */
  cover: ReactNode;
  className: string;
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-muted ${className}`}
    >
      {isPlaying ? (
        <iframe
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
          src={src}
          title={title}
        />
      ) : (
        <button
          className="group absolute inset-0 flex size-full items-center justify-center"
          onClick={() => setIsPlaying(true)}
          type="button"
        >
          {cover}
          <span className="relative flex size-16 items-center justify-center rounded-full bg-black/70 text-white transition-transform group-hover:scale-110">
            <svg
              aria-hidden="true"
              className="ml-1 size-7"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
};
export default VideoPlayer;
