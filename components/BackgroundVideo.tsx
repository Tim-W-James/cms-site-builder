"use client";

import { useEffect, useRef, useState } from "react";
import BackgroundMotionButton from "@/components/BackgroundMotionButton";
import { useBackgroundMotion } from "@/components/useBackgroundMotion";

/**
 * A silent, repeating video that appears over the image behind it once it
 * starts. Nothing is downloaded until it plays.
 */
const BackgroundVideo = ({ src }: { src: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldPlay, setShouldPlay] = useBackgroundMotion();
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldPlay) {
      video?.pause();
      return;
    }
    video?.play().catch((error: unknown) => {
      // Browsers can refuse to autoplay, e.g. in a low power mode. Pausing
      // before playback starts also ends up here, which needs no change.
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setShouldPlay(false);
      }
    });
  }, [shouldPlay, setShouldPlay]);

  return (
    <>
      <video
        aria-hidden="true"
        className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-700 ${hasStarted ? "" : "opacity-0"}`}
        loop
        muted
        onPlaying={() => setHasStarted(true)}
        playsInline
        preload="none"
        ref={videoRef}
        src={src}
        tabIndex={-1}
      />
      <BackgroundMotionButton isPlaying={shouldPlay} onChange={setShouldPlay} />
    </>
  );
};
export default BackgroundVideo;
