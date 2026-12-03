import type { ReleaseInfo } from "../types/release";

export const RELEASE_MANIFEST_URL = "/release.json";

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: "0.1.0",
  releaseDate: "2026-12-02",
  fileName: "200-OK-Setup-0.1.0.exe",
  downloadUrl: "/downloads/200-OK-Setup-0.1.0.exe",
  sizeLabel: "132.7 MB",
  sha256: "8c9889831d0dd1ac9dced82b9d84ca94d9b5414480378f2fbac31b1d4bcd7388",
  platform: "Windows 10 / 11 (x64)",
};
