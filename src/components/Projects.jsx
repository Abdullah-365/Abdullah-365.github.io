import { useEffect, useRef, useState } from 'react'
import Section from './Section'
import DecryptText from './DecryptText'
import { projects } from '../data/content'
import { store, useStore } from '../lib/store'
import { sfx } from '../lib/sound'

const asset = (src) => import.meta.env.BASE_URL + src
const linkTo = (p) => `#/project/${p.id}`
const fromHash = () => {
  const m = location.hash.match(/^#\/project\/([\w-]+)/)
  return (m && projects.find((p) => p.id === m[1])) || null
}

function Shot({ image, eager }) {
  return <img src={asset(image.src)} alt={image.alt} width={image.w} height={image.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

function Card({ p, i, onOpen, expanded }) {
  const extLabel = p.badge === 'live app' ? 'Live tool ↗' : 'GitHub ↗'
  return (
    <article className="card panel" style={{ '--i': i }}>
      {p.image && (
        <button className="card-shot" onClick={() => onOpen(p)} tabIndex={-1} aria-hidden>
          <Shot image={p.image} />
        </button>
      )}
      <div className="card-head mono">
        <span className="tag">{p.code}</span>
        <span className="dim">{p.term}</span>
        {p.link && <span className="card-live">● {p.badge ?? 'public repo'}</span>}
      </div>
      <DecryptText as="h3" text={p.title} className="card-title" duration={420} />
      {p.metric && <p className="card-metric mono">{p.metric}</p>}
      <p className="card-line">{p.oneLiner}</p>
      {expanded && (
        <ul className="card-details">
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
      <ul className="tags mono">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="card-actions mono">
        <button className="card-open" onClick={() => onOpen(p)}>
          <span>Case study</span>
          <span aria-hidden>→</span>
          <span className="sr-only">: {p.title}</span>
        </button>
        {p.link && (
          <a className="card-ext" href={p.link} target="_blank" rel="noreferrer">
            {extLabel}
          </a>
        )}
      </div>
    </article>
  )
}

function CopyLink({ project }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname + linkTo(project))
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <button className="btn" onClick={copy}>
      {copied ? 'Link copied' : 'Copy link to this project'}
    </button>
  )
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])

  return (
    <dialog ref={ref} className="dialog panel" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {project && (
        <div className="dialog-inner">
          <div className="dialog-head mono">
            <span className="tag">{project.code}</span>
            <span className="dim">{project.term}</span>
            <button className="chip dialog-close" onClick={onClose} aria-label="Close" autoFocus>
              esc ✕
            </button>
          </div>
          <DecryptText as="h3" text={project.title} active className="dialog-title" duration={450} />
          {project.metric && <p className="card-metric mono">{project.metric}</p>}
          <p className="dialog-line">{project.oneLiner}</p>
          {project.image && (
            <a className="dialog-shot" href={asset(project.image.src)} target="_blank" rel="noreferrer" title="Open the full-size image">
              <Shot image={project.image} eager />
            </a>
          )}
          <ul className="dialog-details">
            {project.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <ul className="tags mono">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="dialog-actions">
            {project.link && (
              <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">
                {project.linkLabel ?? 'View on GitHub'} ↗
              </a>
            )}
            <CopyLink project={project} />
          </div>
        </div>
      )}
    </dialog>
  )
}

export default function Projects() {
  const mode = useStore((s) => s.mode)
  // The open project lives in the address (#/project/<id>), so it can be linked and shared.
  const [open, setOpen] = useState(fromHash)

  useEffect(() => {
    const sync = () => setOpen(fromHash())
    window.addEventListener('hashchange', sync)
    if (fromHash()) document.getElementById('projects')?.scrollIntoView()
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const close = () => {
    if (fromHash()) history.replaceState(null, '', location.pathname + location.search + '#projects')
    setOpen(null)
  }
  const featured = projects.filter((p) => p.featured)
  const archive = projects.filter((p) => !p.featured)

  const openFile = (p) => {
    if (store.get().sound) sfx.select()
    history.replaceState(null, '', linkTo(p))
    setOpen(p)
  }

  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      file="projects.enc"
      dir="projects/"
      title="Selected security tooling & architecture"
      kicker="Open-source tools, live deployments, and enterprise lab builds. Open any project for the full architecture and validation notes."
    >
      <div className="cards">
        {featured.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={openFile} expanded={mode === 'engineer'} />
        ))}
      </div>
      <div className="archive panel">
        <p className="archive-head mono">
          <span className="dim">$</span> ls -l ./labs-and-coursework <span className="dim">· {archive.length} more projects</span>
        </p>
        <ul>
          {archive.map((p) => (
            <li key={p.id}>
              <button className="archive-row" onClick={() => openFile(p)}>
                <span className="mono dim">-rw-r--r--</span>
                <span className="mono archive-code">{p.code}</span>
                <span className="archive-title">{p.title}</span>
                <span className="mono dim archive-term">{p.term}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ProjectDialog project={open} onClose={close} />
    </Section>
  )
}
