import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchReleaseInfo } from "../../src/services/releaseService";
import { FALLBACK_RELEASE } from "../../src/config/releaseConfig";

describe("releaseService", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns parsed release info when /release.json responds with valid data", async () => {
    const payload = {
      version: "0.2.0",
      releaseDate: "2026-12-05",
      fileName: "200-OK-Setup-0.2.0.exe",
      downloadUrl: "/downloads/200-OK-Setup-0.2.0.exe",
      sizeLabel: "90 MB",
      sha256: "abc123",
      platform: "Windows 10 / 11 (x64)",
    };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => payload,
    }));

    const result = await fetchReleaseInfo();
    expect(result.release).toEqual(payload);
    expect(result.isFallback).toBe(false);
  });

  it("falls back to static config when HTTP response is not ok", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));

    const result = await fetchReleaseInfo();
    expect(result.release).toEqual(FALLBACK_RELEASE);
    expect(result.isFallback).toBe(true);
  });

  it("falls back to static config when fetch rejects or payload is invalid", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));

    const result = await fetchReleaseInfo();
    expect(result.release).toEqual(FALLBACK_RELEASE);
    expect(result.isFallback).toBe(true);
  });
});
