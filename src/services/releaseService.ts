import { FALLBACK_RELEASE, RELEASE_MANIFEST_URL } from "../config/releaseConfig";
import type { ReleaseInfo, ReleaseResult } from "../types/release";

function isValidReleaseInfo(data: unknown): data is ReleaseInfo {
  if (typeof data !== "object" || data === null) return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.version === "string" &&
    typeof candidate.releaseDate === "string" &&
    typeof candidate.fileName === "string" &&
    typeof candidate.downloadUrl === "string" &&
    typeof candidate.sizeLabel === "string" &&
    typeof candidate.sha256 === "string" &&
    typeof candidate.platform === "string"
  );
}

/** Fetches the self-hosted release manifest and falls back to static config on failure. */
export async function fetchReleaseInfo(): Promise<ReleaseResult> {
  try {
    const response = await fetch(RELEASE_MANIFEST_URL);
    if (!response.ok) {
      return { release: FALLBACK_RELEASE, isFallback: true };
    }
    const data: unknown = await response.json();
    if (!isValidReleaseInfo(data)) {
      return { release: FALLBACK_RELEASE, isFallback: true };
    }
    return { release: data, isFallback: false };
  } catch {
    return { release: FALLBACK_RELEASE, isFallback: true };
  }
}
