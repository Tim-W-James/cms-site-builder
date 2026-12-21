"use client";

import { type PointerEvent, type ReactNode, useId, useRef } from "react";

/** Touching the trigger focuses it instead, which keeps the tooltip open. */
const isHover = (event: PointerEvent) => event.pointerType !== "touch";

/**
 * Shows text above its content on hover, focus or tap. As a popover, it can't be
 * cut off by what's around it, and closes with Escape or a tap elsewhere.
 */
const Tooltip = ({
  text,
  hasOwnText = false,
  isFocusable = true,
  className = "",
  children,
}: {
  text: string;
  /** Whether the content already includes the tooltip's text for screen readers. */
  hasOwnText?: boolean;
  /** Turn off when the content can already take focus, e.g. a link. */
  isFocusable?: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const id = useId();
  const popover = useRef<HTMLSpanElement>(null);
  const toggle = (isOpen: boolean) => popover.current?.togglePopover(isOpen);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: only shows a description, which the trigger inside also has
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboards open it by focusing the trigger
    <span
      className="tooltip"
      onBlur={() => toggle(false)}
      onClick={() => toggle(true)}
      onFocus={() => toggle(true)}
      onPointerEnter={(event) => isHover(event) && toggle(true)}
      onPointerLeave={(event) => isHover(event) && toggle(false)}
    >
      <span
        aria-describedby={hasOwnText ? undefined : id}
        className={`tooltip-trigger ${className}`}
        tabIndex={isFocusable ? 0 : undefined}
      >
        {children}
      </span>
      <span
        aria-hidden={hasOwnText || undefined}
        className="tooltip-popover"
        id={id}
        popover="auto"
        ref={popover}
        role="tooltip"
      >
        <span className="surface-default block max-w-xs whitespace-normal rounded-md border px-3 py-1.5 text-left font-normal font-sans text-sm normal-case not-italic tracking-normal shadow-lg">
          {text}
        </span>
      </span>
    </span>
  );
};
export default Tooltip;
