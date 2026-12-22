import { profile } from "../data/profile";

export function Stats({ career = false }: { career?: boolean }) {
  return (
    <dl className="professional-stats">
      {(career ? [...profile.stats.slice(0, 2), ...profile.careerStats] : profile.stats).map(s => (
        <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
      ))}
    </dl>
  );
}

export function About({ showStats = true }: { showStats?: boolean }) {
  return (
    <>
      <h3 className="professional-heading">{profile.aboutHeading}</h3>
      <div className="about-copy">{profile.about.map(p => <p key={p}>{p}</p>)}</div>
      {showStats && <Stats />}
    </>
  );
}

export function TelecomPlatforms() {
  return (
    <div className="telecom-map">
      <h4>T-Mobile engineering domains</h4>
      <div className="telecom-root">T-Mobile digital experiences</div>
      <div className="telecom-domains">
        {profile.telecomDomains.map(domain => (
          <section key={domain.name} className="telecom-domain">
            <h5>{domain.name}</h5>
            {domain.platforms.map(platform => (
              <div key={platform.name} className="telecom-platform">
                <strong>{platform.url ? <a href={platform.url} target="_blank" rel="noopener noreferrer">{platform.name} ↗</a> : platform.name}</strong>
                <p>{platform.description}</p>
              </div>
            ))}
          </section>
        ))}
      </div>
      <p className="concept-note">Conceptual view of engineering experience across three domains.</p>
    </div>
  );
}

export function Career({ chronological = false }: { chronological?: boolean }) {
  const jobs = chronological ? [...profile.career].reverse() : profile.career;
  return (
    <>
      <Stats career />
      <ol className="professional-timeline">
        {jobs.map(job => (
          <li key={job.company}>
            <div className="career-period">{job.period}</div>
            <article>
              <p className="career-chapter">{job.chapter}</p>
              <h3>{job.company}</h3>
              <p className="job-role">{job.role}</p>
              <p>{job.points[0]}</p>
              {(job.points.length > 1 || job.company === "T-Mobile") && (
                <details className="career-details">
                  <summary>Explore highlights</summary>
                  {job.points.length > 1 && <ul>{job.points.slice(1).map(point => <li key={point}>{point}</li>)}</ul>}
                  {job.company === "T-Mobile" && <TelecomPlatforms />}
                </details>
              )}
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Innovation() {
  return (
    <>
      <p className="professional-intro">A portfolio of research initiatives, experiments and public learning work. Research workflows are illustrative and do not represent production deployments.</p>
      <div className="innovation-grid">
        {profile.products.map(project => (
          <article className="innovation-card" key={project.title}>
            <div className="innovation-meta"><span>{project.type}</span><span>{project.status}</span></div>
            <h3>{project.title}</h3>
            <p>{project.body}</p>
            <details>
              <summary>Explore the {project.url ? "learning" : "research"} workflow</summary>
              <ol className="mini-flow" aria-label={project.title + " workflow"}>
                {project.stages.map(stage => <li key={stage}>{stage}</li>)}
              </ol>
            </details>
            {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Visit Tomorrow AI Land ↗</a>}
          </article>
        ))}
      </div>
    </>
  );
}

export function FutureVision() {
  return (
    <div className="future-content">
      <h3>{profile.futureHeading}</h3>
      <p>{profile.future}</p>
      <blockquote className="professional-quote">{profile.visionStatement}</blockquote>
      <div className="research-grid">
        {profile.researchAreas.map(area => <article key={area.title}><h4>{area.title}</h4><p>{area.status}</p></article>)}
      </div>
      <h3>Conceptual technology roadmap</h3>
      <ol className="vision-roadmap">
        {profile.roadmap.map(step => <li key={step.title}><strong>{step.title}</strong><span>{step.body}</span></li>)}
      </ol>
      <p className="concept-note">Research direction, not a dated delivery commitment.</p>
      <blockquote className="professional-quote">{profile.personalStatement}</blockquote>
    </div>
  );
}

export function Education() {
  return (
    <div className="education-content">
      <div className="education-grid">
        {profile.education.map(e => (
          <article key={e.degree}><h3>{e.degree}</h3><p>{e.place}</p><small>{e.country}</small></article>
        ))}
      </div>
      <h3>Continuous learning</h3>
      <div className="tags">{profile.learning.map(topic => <span key={topic}>{topic}</span>)}</div>
    </div>
  );
}

export function Contact() {
  return (
    <div className="contact-content">
      <h3>{profile.contactHeading}</h3>
      <p>{profile.contact}</p>
      <div className="contact-actions">
        <a className="btn primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a>
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
      <p>{profile.resumeNote}</p>
      <p>{profile.location}</p>
    </div>
  );
}
