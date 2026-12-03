import type { PlatformKey } from "../types/release";

export interface OsDetection {
  readonly platform: PlatformKey;
  readonly isWindows: boolean;
}

/** Maps a browser user-agent string to a simplified desktop platform key. */
export function detectPlatform(userAgent: string): PlatformKey {
  const ua = userAgent.toLowerCase();
  if (ua.includes("windows")) return "windows";
  if (ua.includes("macintosh") || ua.includes("mac os")) return "macos";
  if (ua.includes("linux")) return "linux";
  return "unknown";
}

/** Returns the detected OS platform for the current visitor. */
export function useOsDetect(overrideUserAgent?: string): OsDetection {
  const agent = overrideUserAgent ?? (typeof navigator !== "undefined" ? navigator.userAgent : "");
  const platform = detectPlatform(agent);
  return { platform, isWindows: platform === "windows" };
}
