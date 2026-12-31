import { useState } from 'react'
import Section from './Section'
import DecryptText from './DecryptText'
import { education, experience, profile, skills } from '../data/content'
import { useInView } from '../lib/useScramble'

const asset = (src) => import.meta.env.BASE_URL + src

export function About() {
  return (
    <Section id="about" index="01" label="About" file="about.enc" dir="about/" title="Security engineering, validated on real infrastructure">
      <div className="about">
        <div className="about-text">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="stat panel">
                <DecryptText as="span" text={s.value} className="stat-value mono" duration={450} />
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="term panel mono" aria-label="Candidate snapshot terminal">
          <div className="term-bar">
            <i />
            <i />
            <i />
            <span>profile@abdullah1.dev: ~</span>
          </div>
          <div className="term-body">
            <p>
              <span className="ok">$</span> whoami
            </p>
            <p className="out">abdullah · Toronto, ON</p>
            <p>
              <span className="ok">$</span> cat academic_standing.txt
            </p>
            <p className="out">3.9 / 4.0 GPA · 2× President&apos;s Honour List · 3× Merit Scholarship</p>
            <p>
              <span className="ok">$</span> cat focus.txt
            </p>
            <p className="out">Win/AD Security · AppSec · Network Defense · DFIR · Secure AI</p>
            <p>
              <span className="ok">$</span> cat availability.txt
            </p>
            <p className="out">Summer 2027 Co-op / Internship (May 2027 · 4 or 8 mo)</p>
            <p>
              <span className="ok">$</span> <span className="cursor" />
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      file="experience.enc"
      dir="experience/"
      title="Experience, leadership & academic honours"
      kicker="Campus security labs, applied AI research, student community leadership, and verified academic standing."
    >
      <ol className="log">
        {experience.map((e, i) => (
          <li key={e.role} className="log-row panel" style={{ '--i': i }}>
            <div className="log-meta mono">
              <span className={`level ${e.level === 'ACTIVE' ? 'level-active' : ''}`}>{e.level}</span>
              <span className="dim">
                {e.start} – {e.end}
              </span>
            </div>
            <div className="log-main">
              <div className="log-title-row">
                <DecryptText as="h3" text={e.role} className="log-role" duration={420} />
                {e.note && <span className="log-note mono">{e.note}</span>}
              </div>
              <p className="log-org mono">
                {e.org} {e.place && <span className="dim">· {e.place}</span>}
              </p>
              <ul className="log-details">
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="edu-wrap">
        <p className="edu-head mono">
          <span className="dim">//</span> education &amp; verified academic honours
        </p>
        <div className="edu-card panel">
          <div className="edu-top">
            <div>
              <span className="tag mono">HONOURS DEGREE</span>
              <h3 className="edu-degree">{education.degree}</h3>
              <p className="edu-school mono">
                {education.school} <span className="dim">· {education.location} · {education.when}</span>
              </p>
              <p className="edu-standing">{education.standing}</p>
            </div>
            <div className="edu-gpa">
              <span className="mono edu-gpa-val">{education.gpa}</span>
              <span className="mono dim edu-gpa-lbl">Cumulative GPA</span>
            </div>
          </div>

          <ul className="edu-honours">
            {education.honours.map((h) => (
              <li key={h}>
                <span className="ok" aria-hidden>★</span> {h}
              </li>
            ))}
          </ul>

          <div className="edu-courses-wrap">
            <span className="mono dim edu-courses-lbl">SELECTED A+ SECURITY COURSEWORK</span>
            <ul className="edu-courses mono">
              {education.coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  const [ref, seen] = useInView({ threshold: 0.15 })
  const total = skills.reduce((n, s) => n + s.items.length, 0)
  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      file="skills.enc"
      dir="skills/"
      title="Technical stack & security domains"
      kicker={`Verified tools, platforms, languages, and frameworks across ${skills.length} security domains (${total} capabilities).`}
    >
      <div ref={ref} className={`nmap term panel mono ${seen ? 'is-scanning' : ''}`}>
        <div className="term-bar">
          <i />
          <i />
          <i />
          <span>capabilities · abdullah1.dev</span>
        </div>
        <div className="term-body">
          <p>
            <span className="ok">$</span> nmap -sV -p- abdullah1.dev
          </p>
          <p className="dim">Starting Nmap 7.95 · Service scan report for abdullah1.dev</p>
          <div className="nmap-table" role="table" aria-label="Skills by category">
            <div className="nmap-row nmap-th" role="row">
              <span role="columnheader">PORT</span>
              <span role="columnheader">STATE</span>
              <span role="columnheader">SERVICE</span>
              <span role="columnheader">CAPABILITIES</span>
            </div>
            {skills.map((s, i) => (
              <div key={s.port} className="nmap-row" role="row" style={{ '--i': i }}>
                <span role="cell" className="nmap-port">{s.port}</span>
                <span role="cell" className="ok">open</span>
                <span role="cell" className="nmap-svc">
                  {s.service}
                  <em>{s.label}</em>
                </span>
                <span role="cell" className="nmap-items">
                  {s.items.map((it) => (
                    <b key={it}>{it}</b>
                  ))}
                </span>
              </div>
            ))}
          </div>
          <p className="dim nmap-done">
            {skills.length} security domains verified · 0 unverified certifications listed.
          </p>
        </div>
      </div>
    </Section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <Section
      id="contact"
      index="05"
      label="Contact"
      file="contact.enc"
      dir="contact/"
      title="Get in touch"
      kicker={`Seeking ${profile.seeking}. Recruiters, hiring managers, engineers, and fellow CTF players are welcome to reach out.`}
    >
      <div className="contact">
        <div className="contact-main panel">
          <p className="mono dim">primary contact</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            <DecryptText text={profile.email} duration={650} />
          </a>
          <div className="contact-cta">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              Send an email
            </a>
            <button className="btn" onClick={copy}>
              {copied ? 'Copied ✓' : 'Copy address'}
            </button>
            <a className="btn" href={asset(profile.resume)} target="_blank" rel="noreferrer">
              Resume PDF ↗
            </a>
          </div>
        </div>
        <div className="contact-side">
          <a className="endpoint panel" href={profile.github} target="_blank" rel="noreferrer">
            <span className="mono dim">github</span>
            <strong>Abdullah-365</strong>
            <span aria-hidden>↗</span>
          </a>
          <a className="endpoint panel" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="mono dim">linkedin</span>
            <strong>abdullah3650</strong>
            <span aria-hidden>↗</span>
          </a>
          <div className="transmission panel mono" aria-label="Intercepted transmission">
            <p className="dim">-----BEGIN INTERCEPTED TRANSMISSION-----</p>
            <p className="hexdump">666c61677b6833785f6d34726b735f7468335f737030747d</p>
            <p className="dim">-----END INTERCEPTED TRANSMISSION-----</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="footer mono">
      <span>© {new Date().getFullYear()} Abdullah · Toronto, ON</span>
      <span className="dim">React Three Fiber · strict CSP · zero trackers, zero cookies</span>
      <a href="#hero">back to top ↑</a>
    </footer>
  )
}
