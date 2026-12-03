import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "../../src/components/hero/HeroSection";
import { FALLBACK_RELEASE } from "../../src/config/releaseConfig";

describe("HeroSection", () => {
  it("renders the 200 OK headline and Windows installer download button", () => {
    render(<HeroSection release={FALLBACK_RELEASE} isWindows={true} loading={false} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/200 OK/i);
    expect(screen.getByRole("link", { name: /Download for Windows/i })).toBeInTheDocument();
  });
});
