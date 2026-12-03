import type { ReactElement } from "react";

/** Renders the 200 OK team-collaboration brand mark matching the desktop app. */
export function LogoMark(): ReactElement {
  return (
    <span className="logo" role="img" aria-label="200 OK">
      <svg viewBox="0 0 1024 1024" aria-hidden="true">
        <defs>
          <linearGradient id="okBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1F2C4A" />
            <stop offset="1" stopColor="#0F1626" />
          </linearGradient>
          <linearGradient id="okHero" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2FD3C6" />
            <stop offset="1" stopColor="#0A8A83" />
          </linearGradient>
        </defs>
        <rect width="1024" height="1024" rx="228" fill="url(#okBg)" />
        <g stroke="#2FD3C6" strokeOpacity=".47" strokeWidth="30" strokeLinecap="round">
          <path d="M512 372L284 748M512 372L740 748M284 748H740" />
        </g>
        <g fill="#fff"><circle cx="284" cy="748" r="98" /><circle cx="740" cy="748" r="98" /></g>
        <g fill="#2FD3C6"><circle cx="284" cy="748" r="38" /><circle cx="740" cy="748" r="38" /></g>
        <circle cx="512" cy="372" r="200" fill="url(#okHero)" />
        <path d="M424 376L486 438L604 310" fill="none" stroke="#fff" strokeWidth="58" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="logonum">200 OK</span>
    </span>
  );
}
