import type { ReactElement } from "react";

interface FooterProps {
  readonly version: string;
}

/** Page footer showing app version and local-first privacy note. */
export function Footer({ version }: FooterProps): ReactElement {
  return (
    <footer className="footer">
      <span>200 OK Desktop · v{version}</span>
      <span>Local-first: sessions &amp; API keys stay on your machine.</span>
    </footer>
  );
}
