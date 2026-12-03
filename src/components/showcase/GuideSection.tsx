import type { ReactElement } from "react";
import { ACCOUNT_STEPS, DOWNLOAD_STEPS } from "../../data/extra/guides";

/** Step-by-step instructions for downloading the installer and creating an account. */
export function GuideSection(): ReactElement {
  return (
    <section id="guide" className="section">
      <h2 style={{ margin: "0 0 18px" }}>Getting started</h2>
      <div className="grid-2">
        <div className="card">
          <div className="step-num">HOW TO DOWNLOAD</div>
          <h3 style={{ margin: "0 0 12px" }}>Install 200 OK on Windows</h3>
          <ol className="guide-list">
            {DOWNLOAD_STEPS.map((s) => (
              <li key={s.step}><strong>{s.title}:</strong> {s.detail}</li>
            ))}
          </ol>
        </div>
        <div className="card">
          <div className="step-num">HOW TO CREATE AN ACCOUNT</div>
          <h3 style={{ margin: "0 0 12px" }}>Sign up once &amp; onboard</h3>
          <ol className="guide-list">
            {ACCOUNT_STEPS.map((s) => (
              <li key={s.step}><strong>{s.title}:</strong> {s.detail}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
