import type { ReactElement } from "react";
import { SYSTEM_REQUIREMENTS } from "../../data/requirements";

/** Displays Windows system requirements and runtime prerequisites. */
export function RequirementsSection(): ReactElement {
  return (
    <section id="requirements" className="section">
      <h2 style={{ margin: "0 0 18px" }}>System requirements</h2>
      <div className="grid-2">
        {SYSTEM_REQUIREMENTS.map((req) => (
          <div key={req.label} className="card">
            <h3 style={{ margin: "0 0 6px", fontSize: "15px" }}>{req.label}</h3>
            <p style={{ margin: 0, color: "var(--mute)", fontSize: "14px" }}>{req.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
