import { useState } from "react";
import { profile } from "../data/profile";

// Illustrative capability flows, deliberately independent of employer topology.
const flows = [
  ["Content models", "Authoring and governance", "Market experiences"],
  ["Estate assessment", "Migration waves", "Readiness review"],
  ["Published content", "Delivery and cache", "Audience"],
  ["Telemetry", "Incident triage", "Recovery validation"],
  ["Exposure review", "Remediation ownership", "Verified closure"],
  ["Scoped plan", "Human review", "Tested change"],
] as const;

export function Practice() {
  const [active, setActive] = useState(0);
  const item = profile.whatIDo[active];
  return (
    <div className="practice">
      <h3>How I run a platform</h3>
      <p>Choose an area to explore my approach.</p>
      <div className="practice-grid">
        {profile.whatIDo.map((entry, i) => (
          <button
            type="button"
            key={entry.title}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <small>0{i + 1}</small>
            {entry.title}
          </button>
        ))}
      </div>
      <div className="practice-focus" aria-live="polite">
        <h3>{item.title}</h3>
        <p>{item.body}</p>
        <ol className="capability-flow" aria-label={"Illustrative workflow for " + item.title}>
          {flows[active].map((step) => <li key={step}>{step}</li>)}
        </ol>
        <p className="flow-note">Conceptual workflow</p>
        <div className="tags">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <h3>How I lead teams</h3>
      {profile.leadership.map((entry) => (
        <details key={entry.title}>
          <summary>{entry.title}</summary>
          <p>{entry.body}</p>
        </details>
      ))}
    </div>
  );
}
export function CaseStory({
  project,
}: {
  project: (typeof profile.work)[number];
}) {
  return (
    <dl className="case-story">
      {[
        ["Challenge", project.body],
        ["My decision", project.decision],
        ["Outcome", project.outcome],
      ].map(([label, copy]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{copy}</dd>
        </div>
      ))}
    </dl>
  );
}
