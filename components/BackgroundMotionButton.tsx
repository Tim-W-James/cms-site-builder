import { PauseIcon } from "@sanity/icons/Pause";
import { PlayIcon } from "@sanity/icons/Play";

/** Pauses or plays a banner's moving background. */
const BackgroundMotionButton = ({
  isPlaying,
  onChange,
}: {
  isPlaying: boolean;
  onChange: (isPlaying: boolean) => void;
}) => {
  const Icon = isPlaying ? PauseIcon : PlayIcon;
  return (
    <button
      className="absolute right-4 bottom-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
      onClick={() => onChange(!isPlaying)}
      type="button"
    >
      <span className="sr-only">
        {isPlaying ? "Pause background" : "Play background"}
      </span>
      <Icon aria-hidden="true" className="size-6" />
    </button>
  );
};
export default BackgroundMotionButton;
