import { useEffect, useState } from "react";

const confirmationDuration = 2000;

/** Copies text, with `isCopied` true for a moment afterwards. */
export const useCopyToClipboard = () => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return;
    }
    const timer = setTimeout(() => setIsCopied(false), confirmationDuration);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
    } catch {
      // The browser refused, so don't claim that it worked
      setIsCopied(false);
    }
  };

  return { isCopied, copy };
};
