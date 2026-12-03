import type { ReactElement } from "react";
import { SUPPORTED_PROVIDERS } from "../../data/features";

/** Displays supported local CLIs and OpenAI-compatible API providers. */
export function ProvidersSection(): ReactElement {
  return (
    <section id="providers" className="section">
      <h2 style={{ margin: "0 0 10px" }}>Works with your own LLM CLI or API</h2>
      <p style={{ margin: "0 0 18px", color: "var(--mute)" }}>
        Bring your existing CLI login or connect any OpenAI-compatible endpoint.
      </p>
      <div className="pill-list">
        {SUPPORTED_PROVIDERS.map((name) => (
          <span key={name} className="pill">{name}</span>
        ))}
      </div>
    </section>
  );
}
