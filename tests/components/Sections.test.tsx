import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ShowcaseSection } from "../../src/components/showcase/ShowcaseSection";
import { GuideSection } from "../../src/components/showcase/GuideSection";
import { FaqSection } from "../../src/components/showcase/FaqSection";

describe("Website Showcase, Guide, and FAQ sections", () => {
  it("renders labeled feature screenshots", () => {
    render(<ShowcaseSection />);
    expect(screen.getByText("GitHub Research")).toBeInTheDocument();
    expect(screen.getByText("Team Timer & Live Monitor")).toBeInTheDocument();
    expect(screen.getByText("Token Saver (Eco Mode)")).toBeInTheDocument();
  });

  it("renders download and account creation guides", () => {
    render(<GuideSection />);
    expect(screen.getByText(/Install 200 OK on Windows/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign up once & onboard/i)).toBeInTheDocument();
  });

  it("renders FAQ items", () => {
    render(<FaqSection />);
    expect(screen.getByText(/Do I need to log in every time/i)).toBeInTheDocument();
  });
});
