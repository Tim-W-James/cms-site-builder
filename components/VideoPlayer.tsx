"use client";

import Image from "next/image";
import { useState } from "react";
import { type Video, videoEmbedUrl, videoThumbnailUrl } from "@/lib/video";

/**
 * Shows a thumbnail with a play button, loading the video player only when
 * clicked. Embedded players are heavy and set cookies, so pages stay fast
 * and private until a visitor chooses to watch.
 */
const VideoPlayer = ({ video, title }: { video: Video; title: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = videoThumbnailUrl(video);

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
      {isPlaying ? (
        <iframe
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
          src={videoEmbedUrl(video)}
          title={title}
        />
      ) : (
        <button
          className="group absolute inset-0 flex size-full items-center justify-center"
          onClick={() => setIsPlaying(true)}
          type="button"
        >
          {thumbnailUrl ? (
            <Image
              alt=""
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              src={thumbnailUrl}
            />
          ) : null}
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
