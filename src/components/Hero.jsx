import DecryptText from './DecryptText'
import { brief, profile } from '../data/content'
import { store, useStore } from '../lib/store'

const asset = (src) => import.meta.env.BASE_URL + src

export function Hero() {
  const booted = useStore((s) => s.booted)
  return (
    <section id="hero" className="hero">
      <div className="hero-scrim" aria-hidden />
      <div className={`hero-inner ${booted ? 'is-on' : ''}`}>
        <p className={`hero-kicker mono fade ${booted ? 'in' : ''}`}>
          <span className="ok">●</span> {profile.availabilityShort}
        </p>
        <DecryptText as="h1" text={profile.name} active={booted} duration={700} delay={60} tick className="hero-name" />
        <DecryptText as="p" text={profile.tagline.join('  ·  ')} active={booted} duration={650} delay={180} className="hero-tagline" />
        <p className={`hero-meta mono fade d2 ${booted ? 'in' : ''}`}>
          {profile.location} <span className="dim">·</span> {profile.school} <span className="dim">·</span>{' '}
          <span className="ok">{profile.honoursShort}</span>
        </p>
        <div className={`hero-cta fade d3 ${booted ? 'in' : ''}`}>
          <a href="#projects" className="btn btn-primary">
            Explore Projects
          </a>
          <a href="#experience" className="btn">
            Experience &amp; Honours
          </a>
          <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="btn">
            Resume PDF ↗
          </a>
        </div>
      </div>
      <p className={`hero-hint mono fade d4 ${booted ? 'in' : ''}`}>
        Scroll to explore · 5 interactive nodes in orbit <span className="bounce">↓</span>
      </p>
    </section>
  )
}

// Executive summary strip under the hero, adapted to the active view mode.
export function Brief() {
  const mode = useStore((s) => s.mode)
  const flags = useStore((s) => s.flags)
  if (mode === 'recruiter')
    return (
      <aside className="brief panel" aria-label="Executive brief">
        <div className="brief-head mono">
          <span className="tag">EXECUTIVE BRIEF</span>
          <span className="dim">Summer 2027 Internships</span>
        </div>
        <p className="brief-seeking">
          Seeking <strong>{profile.seeking}</strong>.
        </p>
        <ul className="brief-list">
          {brief.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="brief-cta">
          <a className="btn btn-primary" href={asset(profile.resume)} target="_blank" rel="noreferrer">
            Resume PDF ↗
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>
            Email Abdullah
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </aside>
    )
  if (mode === 'engineer')
    return (
      <aside className="brief brief-slim panel mono" aria-label="Engineer mode">
        <span className="tag">VIEW: ENGINEER · CTF</span>
        <span>
          Technical details are expanded on every project card. There are <span className="ok">5 flags</span> hidden on this site ({flags.length}/5 found).{' '}
          <button className="link" onClick={() => store.set({ terminal: true })}>
            Open the terminal
          </button>
        </span>
      </aside>
    )
  return (
    <aside className="brief brief-slim panel mono" aria-label="Overview mode">
      <span className="tag">VIEW: OVERVIEW</span>
      <span>Clean portfolio view. Switch between Recruiter and Engineer · CTF modes from the top bar anytime.</span>
    </aside>
  )
}
