import type { ReactElement } from "react";
import { WORKFLOW_STEPS } from "../../data/features";

/** Four-step workflow overview (Research, Council, Plan, Build). */
export function WorkflowSection(): ReactElement {
  return (
    <section id="workflow" className="section">
      <h2 style={{ margin: "0 0 18px" }}>From challenge to working code in 4 steps</h2>
      <div className="grid-4">
        {WORKFLOW_STEPS.map((item) => (
          <article key={item.step} className="card">
            <div className="step-num">STEP {item.step}</div>
            <h3 style={{ margin: "0 0 8px", fontSize: "17px" }}>{item.title}</h3>
            <p style={{ margin: 0, color: "var(--mute)", fontSize: "14px" }}>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
