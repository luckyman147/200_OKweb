import type { ReactElement } from "react";
import type { ReleaseInfo } from "../../types/release";

interface DownloadButtonProps {
  readonly release: ReleaseInfo;
  readonly isWindows: boolean;
  readonly loading: boolean;
}

/** Primary Windows .exe installer download button and platform metadata. */
export function DownloadButton({ release, isWindows, loading }: DownloadButtonProps): ReactElement {
  return (
    <div>
      <a className="dl-btn" href={release.downloadUrl} download={release.fileName}>
        <span>{loading ? "Preparing installer..." : "Download for Windows"}</span>
      </a>
      <p className="dl-meta">
        v{release.version} · {release.sizeLabel} · {release.platform}
      </p>
      {!isWindows && (
        <p className="dl-meta">Currently built for Windows 10/11 (x64). Direct .exe download above.</p>
      )}
    </div>
  );
}
