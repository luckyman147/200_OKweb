import type { ReactElement } from "react";
import { FAQ_ITEMS } from "../../data/extra/faq";

/** Frequently asked questions about installation, privacy, and token saving. */
export function FaqSection(): ReactElement {
  return (
    <section id="faq" className="section">
      <h2 style={{ margin: "0 0 18px" }}>Frequently asked questions</h2>
      <div className="grid-2">
        {FAQ_ITEMS.map((item) => (
          <article key={item.question} className="card">
            <h3 style={{ margin: "0 0 8px", fontSize: "16px" }}>{item.question}</h3>
            <p style={{ margin: 0, color: "var(--mute)", fontSize: "14px" }}>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
