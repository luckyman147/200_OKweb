import type { ReactElement } from "react";
import type { ReleaseInfo } from "../../types/release";

interface ReleaseCardProps {
  readonly release: ReleaseInfo;
}

/** Summary card displaying the current Windows installer version and details. */
export function ReleaseCard({ release }: ReleaseCardProps): ReactElement {
  return (
    <aside className="card" aria-label="Installer release details">
      <div className="step-num">LATEST BUILD</div>
      <h2 style={{ margin: "0 0 8px", fontSize: "20px" }}>{release.fileName}</h2>
      <p style={{ margin: "0 0 6px", color: "var(--mute)", fontSize: "14px" }}>
        Version <strong>{release.version}</strong> · Released {release.releaseDate}
      </p>
      <p style={{ margin: 0, color: "var(--mute)", fontSize: "14px" }}>
        Format: NSIS Windows Installer (`.exe`) · {release.sizeLabel}
      </p>
    </aside>
  );
}
