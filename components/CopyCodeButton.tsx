"use client";

import { CheckmarkIcon } from "@sanity/icons/Checkmark";
import { CopyIcon } from "@sanity/icons/Copy";
import { useCopyToClipboard } from "@/components/useCopyToClipboard";

const CopyCodeButton = ({ code }: { code: string }) => {
  const { isCopied, copy } = useCopyToClipboard();
  const Icon = isCopied ? CheckmarkIcon : CopyIcon;
  return (
    <button
      className="flex cursor-pointer items-center gap-1 rounded-sm px-2 py-1 hover:bg-muted hover:text-foreground"
      onClick={() => copy(code)}
      type="button"
    >
      <Icon aria-hidden="true" className="size-4" />
      <span aria-live="polite">{isCopied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> code</span>
    </button>
  );
};
export default CopyCodeButton;
