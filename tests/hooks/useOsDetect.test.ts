import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { detectPlatform, useOsDetect } from "../../src/hooks/useOsDetect";

describe("useOsDetect", () => {
  it("detects Windows from navigator userAgent", () => {
    expect(detectPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("windows");
  });

  it("detects macOS and Linux from navigator userAgent", () => {
    expect(detectPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)")).toBe("macos");
    expect(detectPlatform("Mozilla/5.0 (X11; Linux x86_64)")).toBe("linux");
  });

  it("returns unknown for unrecognized userAgent", () => {
    expect(detectPlatform("CustomBot/1.0")).toBe("unknown");
  });

  it("exposes isWindows flag from hook", () => {
    const { result } = renderHook(() => useOsDetect("Mozilla/5.0 (Windows NT 10.0; Win64; x64)"));
    expect(result.current.platform).toBe("windows");
    expect(result.current.isWindows).toBe(true);
  });
});
