import type { ReactElement } from "react";
import { useOsDetect } from "./hooks/useOsDetect";
import { useRelease } from "./hooks/useRelease";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/hero/HeroSection";
import { WorkflowSection } from "./components/sections/WorkflowSection";
import { ShowcaseSection } from "./components/showcase/ShowcaseSection";
import { GuideSection } from "./components/showcase/GuideSection";
import { ProvidersSection } from "./components/sections/ProvidersSection";
import { RequirementsSection } from "./components/sections/RequirementsSection";
import { FaqSection } from "./components/showcase/FaqSection";

/** Root application component composing the 200 OK download page. */
export function App(): ReactElement {
  const { release, loading } = useRelease();
  const { isWindows } = useOsDetect();

  return (
    <div id="top" className="container">
      <Navbar />
      <main>
        <HeroSection release={release} isWindows={isWindows} loading={loading} />
        <GuideSection />
        <WorkflowSection />
        <ShowcaseSection />
        <ProvidersSection />
        <RequirementsSection />
        <FaqSection />
      </main>
      <Footer version={release.version} />
    </div>
  );
}
