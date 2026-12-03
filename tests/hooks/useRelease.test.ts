import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useRelease } from "../../src/hooks/useRelease";
import * as releaseService from "../../src/services/releaseService";
import { FALLBACK_RELEASE } from "../../src/config/releaseConfig";

describe("useRelease", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("loads release info from releaseService", async () => {
    const custom = { ...FALLBACK_RELEASE, version: "0.3.0" };
    vi.spyOn(releaseService, "fetchReleaseInfo").mockResolvedValue({
      release: custom,
      isFallback: false,
    });

    const { result } = renderHook(() => useRelease());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.release.version).toBe("0.3.0");
    expect(result.current.isFallback).toBe(false);
  });
});
