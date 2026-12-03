import type { ReactElement } from "react";
import { useCopyText } from "../../hooks/useCopyText";

interface ChecksumBoxProps {
  readonly sha256: string;
}

/** Displays the installer SHA-256 hash with a copy action. */
export function ChecksumBox({ sha256 }: ChecksumBoxProps): ReactElement {
  const { copied, copy } = useCopyText();

  return (
    <div className="checksum">
      <span>SHA-256: {sha256}</span>
      <button type="button" className="copy-btn" onClick={() => void copy(sha256)}>
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
