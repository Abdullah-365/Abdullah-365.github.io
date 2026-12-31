import { useEffect, useRef, useState } from 'react'
import { live, reducedMotion, store, useStore } from '../lib/store'
import { sfx } from '../lib/sound'

const LINES = [
  ['> ', 'initiating secure channel to abdullah1.dev:443'],
  ['> ', 'TLS 1.3 · ClientHello · x25519 · aes-256-gcm'],
  ['> ', 'ServerHello · certificate CN=abdullah1.dev', ' [verified]'],
  ['> ', 'deriving session keys ', '.................. ok'],
  ['> ', 'payload: 5 modules · status ', 'READY'],
]

export const CLEARANCES = [
  { id: 'recruiter', key: '1', label: 'Recruiter', desc: 'Executive brief, honours & direct links' },
  { id: 'engineer', key: '2', label: 'Engineer · CTF', desc: 'Expanded technical depth, scanlines & 5 flags' },
  { id: 'visitor', key: '3', label: 'Overview', desc: 'Clean, focused tour of the portfolio' },
]

// Optional on-demand TLS handshake modal triggered from the top view switcher.
// Visitors always land directly on the live portfolio with zero blocking splash screen.
export default function Boot() {
  const handshake = useStore((s) => s.handshake)
  const mode = useStore((s) => s.mode)
  const sound = useStore((s) => s.sound)
  const [shown, setShown] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const first = useRef(null)

  useEffect(() => {
    if (!handshake) return
    setShown(reducedMotion ? LINES.length : 0)
    setLeaving(false)
    document.documentElement.classList.add('is-locked')
    return () => document.documentElement.classList.remove('is-locked')
  }, [handshake])

  useEffect(() => {
    if (!handshake) return
    if (shown >= LINES.length) {
      first.current?.focus({ preventScroll: true })
      return
    }
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 180 : 280)
    return () => clearTimeout(t)
  }, [handshake, shown])

  const enter = (id) => {
    if (leaving) return
    store.set({ mode: id, booted: true })
    live.decrypt = 1
    live.pulse = 0.9
    if (store.get().sound) sfx.boot()
    setLeaving(true)
    setTimeout(() => {
      store.set({ handshake: false })
      setLeaving(false)
    }, 520)
  }

  useEffect(() => {
    if (!handshake) return
    const onKey = (e) => {
      const c = CLEARANCES.find((item) => item.key === e.key)
      if (c && shown >= LINES.length) enter(c.id)
      else if (e.key === 'Escape') enter(mode || 'recruiter')
      else if (shown < LINES.length) setShown(LINES.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!handshake) return null
  const ready = shown >= LINES.length

  return (
    <div
      className={`boot ${leaving ? 'is-leaving' : ''}`}
      onClick={() => (ready ? null : setShown(LINES.length))}
      role="dialog"
      aria-modal="true"
      aria-label="TLS handshake intro"
    >
      <div className="boot-inner mono">
        <div className="boot-lines" aria-live="polite">
          {LINES.slice(0, shown).map(([p, t, end], i) => (
            <div key={i} className="boot-line">
              <span className="dim">{p}</span>
              {t}
              {end && <span className="ok">{end}</span>}
            </div>
          ))}
          {!ready && <span className="cursor" />}
        </div>

        <div className={`boot-choose ${ready ? 'is-ready' : ''}`}>
          <p className="boot-q">
            {leaving ? (
              <>
                view <span className="ok">{mode}</span> · session active<span className="cursor" />
              </>
            ) : (
              'Select a viewing mode:'
            )}
          </p>
          <div className="boot-options">
            {CLEARANCES.map((c, i) => (
              <button
                key={c.id}
                ref={i === 0 ? first : null}
                className={`boot-option ${mode === c.id ? 'is-picked' : ''}`}
                onClick={() => enter(c.id)}
                disabled={!ready}
              >
                <span className="boot-key">[{c.key}]</span>
                <span className="boot-label">{c.label}</span>
                <span className="boot-desc">{c.desc}</span>
              </button>
            ))}
          </div>
          <p className="boot-auto">
            <button className="boot-skip" onClick={() => enter(mode || 'recruiter')}>
              Close intro →
            </button>
          </p>
          <button className="boot-sound" onClick={() => store.set({ sound: !sound })} disabled={!ready}>
            sound: <span className={sound ? 'ok' : 'dim'}>{sound ? 'on' : 'off'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
