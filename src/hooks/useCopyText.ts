import { useState } from "react";

export interface CopyState {
  readonly copied: boolean;
  readonly copy: (value: string) => Promise<void>;
}

/** Provides clipboard copy state with a brief confirmation reset. */
export function useCopyText(): CopyState {
  const [copied, setCopied] = useState<boolean>(false);

  const copy = async (value: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return { copied, copy };
}
