import { CaseStory } from './Practice'
import { useId, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { filterCaseStudies, industries, type CaseStudy, type Industry } from '../data/profile'

export default function ProjectShowcase({ projects }: { projects: CaseStudy[] }) {
  const [industry, setIndustry] = useState<Industry>('All')
  const [selected, setSelected] = useState(0)
  const id = useId()
  const visible = filterCaseStudies(industry, projects)
  const project = visible[selected]

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % visible.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + visible.length - 1) % visible.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = visible.length - 1
    else return
    event.preventDefault()
    setSelected(next)
    document.getElementById(`${id}-project-${next}`)?.focus()
  }

  return (
    <div className="project-showcase professional-cases">
      <div className="case-filters" aria-label="Filter case studies by industry">
        {industries.map(filter => <button key={filter} type="button" aria-pressed={industry === filter} onClick={() => { setIndustry(filter); setSelected(0) }}>{filter}</button>)}
      </div>
      <p className="case-count" role="status">{visible.length} case {visible.length === 1 ? 'study' : 'studies'}</p>
      <div className="case-list" role="tablist" aria-label="Enterprise case studies">
        {visible.map((item, index) => (
          <button type="button" role="tab" key={item.title} id={`${id}-project-${index}`}
            aria-selected={selected === index} aria-controls={`${id}-detail`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)} onKeyDown={(event) => navigate(event, index)}>
            <span>{item.org} · {item.industry}</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>
      {project && <div role="tabpanel" id={`${id}-detail`} aria-labelledby={`${id}-project-${selected}`} tabIndex={0} className="case-panel">
        <p className="case-org">{project.org} · {project.industry}</p>
        <h3>{project.title}</h3>
        <CaseStory project={project} />
        <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.url && <a className="public-platform-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit public platform ↗</a>}
      </div>}
    </div>
  )
}
