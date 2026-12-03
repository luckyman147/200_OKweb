import type { ReactElement } from "react";
import { LogoMark } from "../hero/LogoMark";

/** Top navigation bar with 200 OK brand mark and section anchors. */
export function Navbar(): ReactElement {
  return (
    <header className="navbar">
      <a href="#top" className="logo">
        <LogoMark />
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#guide">How to start</a>
        <a href="#workflow">Workflow</a>
        <a href="#showcase">Screenshots</a>
        <a href="#faq">FAQ</a>
      </nav>
    </header>
  );
}
