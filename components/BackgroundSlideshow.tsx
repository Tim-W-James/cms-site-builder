"use client";

import { type ReactNode, useEffect, useState } from "react";
import BackgroundMotionButton from "@/components/BackgroundMotionButton";
import { useBackgroundMotion } from "@/components/useBackgroundMotion";

const slideDuration = 6000;

/** Images that fade from one to the next, starting again after the last. */
const BackgroundSlideshow = ({
  slides,
}: {
  slides: { key: string; image: ReactNode }[];
}) => {
  const [isPlaying, setIsPlaying] = useBackgroundMotion();
  // Counts up rather than wrapping, so it also tells which have been shown
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timer = setInterval(
      () => setStep((current) => current + 1),
      slideDuration,
    );
    return () => clearInterval(timer);
  }, [isPlaying]);

  // The next image loads ahead of time; later ones wait until they're needed
  const loadedCount = step + (isPlaying ? 2 : 1);
  const currentIndex = step % slides.length;
  return (
    <>
      <div className="absolute inset-0 -z-20">
        {slides.slice(0, loadedCount).map(({ key, image }, index) => (
          <div
            aria-hidden={index !== currentIndex}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? "" : "opacity-0"}`}
            key={key}
          >
            {image}
          </div>
        ))}
      </div>
      <BackgroundMotionButton isPlaying={isPlaying} onChange={setIsPlaying} />
    </>
  );
};
export default BackgroundSlideshow;
