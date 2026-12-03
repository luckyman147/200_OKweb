import type { ReactElement } from "react";
import { SHOWCASE_ITEMS } from "../../data/showcase";

/** Displays labeled screenshots of every key 200 OK desktop feature. */
export function ShowcaseSection(): ReactElement {
  return (
    <section id="showcase" className="section">
      <h2 style={{ margin: "0 0 8px" }}>Inside 200 OK</h2>
      <p style={{ margin: "0 0 22px", color: "var(--mute)" }}>Explore every screen from research and council review to team monitoring.</p>
      <div className="shot-grid">
        {SHOWCASE_ITEMS.map((item) => (
          <figure key={item.feature} className="shot-card">
            <img src={item.image} alt={item.feature} loading="lazy" />
            <figcaption>
              <strong>{item.feature}</strong>
              <span>{item.description}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
