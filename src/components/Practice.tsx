import { useState } from "react";
import { profile, type CaseStudy } from "../data/profile";

export function Practice() {
  const [active, setActive] = useState(0);
  const item = profile.whatIDo[active];
  return (
    <div className="practice">
      <div className="practice-grid" aria-label="Technical capabilities">
        {profile.whatIDo.map((entry, i) => (
          <button type="button" key={entry.title} aria-pressed={active === i} onClick={() => setActive(i)}>
            {entry.title}
          </button>
        ))}
      </div>
      <div className="practice-focus" aria-live="polite">
        <h3>{item.title}</h3>
        <p>{item.body}</p>
        <ol className="capability-flow" aria-label={"Conceptual workflow for " + item.title}>
          {item.flow.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <p className="flow-note">Illustrative capability workflow — not employer architecture.</p>
        <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      <h3>Technical expertise</h3>
      <div className="expertise-grid">
        {profile.technologyGroups.map(group => (
          <article key={group.title} className="expertise-item">
            <h4>{group.title}</h4>
            <div className="tags">{group.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Leadership() {
  const [active, setActive] = useState(0);
  return (
    <div className="leadership-content">
      <h3>{profile.leadershipHeading}</h3>
      <p>{profile.leadershipIntro}</p>
      <div className="leadership-grid">
        {profile.leadership.map(entry => (
          <details key={entry.title}><summary>{entry.title}</summary><p>{entry.body}</p></details>
        ))}
      </div>
      <h3>My leadership framework</h3>
      <div className="framework-steps" aria-label="Leadership framework">
        {profile.leadershipFramework.map((step, i) => (
          <button key={step.title} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{step.title}</button>
        ))}
      </div>
      <p className="framework-detail" aria-live="polite"><strong>{profile.leadershipFramework[active].title}</strong> · {profile.leadershipFramework[active].body}</p>
      <blockquote className="professional-quote">{profile.leadershipStatement}</blockquote>
    </div>
  );
}

export function CaseStory({ project }: { project: CaseStudy }) {
  return (
    <dl className="case-story">
      {[
        ["Business challenge", project.body],
        ["My contribution", project.decision],
        ["Delivered capabilities", project.outcome],
      ].map(([label, copy]) => (
        <div key={label}><dt>{label}</dt><dd>{copy}</dd></div>
      ))}
    </dl>
  );
}
