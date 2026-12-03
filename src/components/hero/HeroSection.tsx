import type { ReactElement } from "react";
import type { ReleaseInfo } from "../../types/release";
import { DownloadButton } from "./DownloadButton";
import { ReleaseCard } from "../release/ReleaseCard";

interface HeroSectionProps {
  readonly release: ReleaseInfo;
  readonly isWindows: boolean;
  readonly loading: boolean;
}

/** Hero banner introducing 200 OK with the primary Windows installer CTA. */
export function HeroSection({ release, isWindows, loading }: HeroSectionProps): ReactElement {
  return (
    <section className="hero">
      <div>
        <span className="eyebrow">Desktop App · Team Edition · Windows</span>
        <h1>Share, review, and ship with your team in 200 OK.</h1>
        <p className="lead">
          Research GitHub repos, run a 4-reviewer council, share plans and files with your team,
          and build directly into a clean folder using your own LLM CLI or API key.
        </p>
        <DownloadButton release={release} isWindows={isWindows} loading={loading} />
      </div>
      <ReleaseCard release={release} />
    </section>
  );
}
