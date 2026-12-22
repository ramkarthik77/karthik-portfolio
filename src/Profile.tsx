import { profile } from './data/profile'
import { Leadership, Practice } from './components/Practice'
import { About, Career, Contact, Education, FutureVision, Innovation, Stats } from './components/PortfolioSections'
import ProjectShowcase from './components/ProjectShowcase'

const launchYear = new Date().getFullYear()
const sections = [
  ['about', 'About'],
  ['career', 'Career'],
  ['architecture', 'Architecture'],
  ['leadership', 'Leadership'],
  ['products', 'Innovation'],
  ['work', 'Case studies'],
  ['future', 'Future vision'],
  ['education', 'Education'],
  ['contact', 'Contact'],
] as const

export default function Profile({ onBack }: { onBack: () => void }) {
  return (
    <div className="professional-page">
      <a className="profile-skip" href="#about">Skip to profile content</a>
      <header className="profile-nav">
        <div className="profile-brand-row"><a href="#top" className="profile-wordmark">KG<span>07</span></a><button className="back-to-track" onClick={onBack}>← Motor Park</button></div>
        <nav aria-label="Portfolio sections">
          {sections.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
      </header>
      <main id="top">
        <header className="profile-header">
          <div>
            <p className="profile-role">{profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="profile-tagline">{profile.tagline}</p>
            <div className="contact-actions">
              <a className="btn primary" href="#work">Explore case studies</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
          <Stats />
        </header>
        <section id="about" className="professional-section"><h2>About me</h2><About showStats={false} /></section>
        <section id="career" className="professional-section"><h2>Career journey</h2><Career /></section>
        <section id="architecture" className="professional-section"><h2>Architecture & technical expertise</h2><Practice /></section>
        <section id="leadership" className="professional-section"><h2>Engineering leadership</h2><Leadership /></section>
        <section id="products" className="professional-section"><h2>Innovation & research lab</h2><Innovation /></section>
        <section id="work" className="professional-section"><h2>Enterprise case studies</h2><ProjectShowcase projects={profile.work} /></section>
        <section id="future" className="professional-section"><h2>Future vision</h2><FutureVision /></section>
        <section id="education" className="professional-section"><h2>Education</h2><Education /></section>
        <section id="contact" className="professional-section"><h2>Contact</h2><Contact /></section>
      </main>
      <footer className="profile-footer"><span>© {launchYear} {profile.name}</span><span>{profile.location}</span></footer>
    </div>
  )
}
