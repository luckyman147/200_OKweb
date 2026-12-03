import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { DownloadButton } from "../../src/components/hero/DownloadButton";
import { FALLBACK_RELEASE } from "../../src/config/releaseConfig";

describe("DownloadButton", () => {
  it("renders a direct download anchor for the Windows .exe installer", () => {
    render(<DownloadButton release={FALLBACK_RELEASE} isWindows={true} loading={false} />);
    const link = screen.getByRole("link", { name: /Download for Windows/i });
    expect(link).toHaveAttribute("href", FALLBACK_RELEASE.downloadUrl);
    expect(link).toHaveAttribute("download", FALLBACK_RELEASE.fileName);
    expect(screen.getByText(/v0\.1\.0/)).toBeInTheDocument();
  });

  it("shows a Windows-only note when visitor is not on Windows", () => {
    render(<DownloadButton release={FALLBACK_RELEASE} isWindows={false} loading={false} />);
    expect(screen.getByText(/Currently built for Windows 10\/11/i)).toBeInTheDocument();
  });
});
