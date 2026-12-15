import { useRef } from 'react'
import { about } from '../data'
import { useScene, range, eOut, words } from '../engine/hooks'
import TiltCard from '../components/TiltCard'

const RED_WORDS = new Set(['AI', 'ML', 'building.', 'React.js', 'responsive'])

function SocialIcon({ id }: { id: 'linkedin' | 'github' | 'codolio' }) {
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
        />
      </svg>
    )
  }
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14"
      />
    </svg>
  )
}

/* A soft red shade washes in behind her as she sits. */
export function AboutBack() {
  const root = useRef<HTMLDivElement>(null)
  const disc = useRef<HTMLDivElement>(null)
  useScene('about', ({ enter, exit, vis }) => {
    root.current!.style.opacity = String(vis)
    root.current!.style.visibility = vis <= 0 ? 'hidden' : 'visible'
    const s = eOut(range(enter, 0.3, 1))
    disc.current!.style.opacity = String(s * (1 - exit))
    disc.current!.style.transform = `translate3d(${(1 - s) * -12}vw,0,0)`
  })
  return (
    <div className="about-back" ref={root}>
      <div className="shade" ref={disc} />
    </div>
  )
}

export default function About() {
  const wordsRef = useRef<HTMLSpanElement[]>([])
  const head = useRef<HTMLDivElement>(null)
  const stats = useRef<HTMLDivElement>(null)
  const list = words(about.manifesto)

  useScene('about', ({ enter, p, exit }) => {
    const n = list.length
    const prog = range(p, 0.02, 0.55) * (n + 4)
    wordsRef.current.forEach((w, i) => {
      const t = Math.min(1, Math.max(0, prog - i))
      w.style.opacity = String(0.1 + t * 0.9)
      w.style.transform = `translate3d(0,${(1 - t) * 0.25}em,0)`
      w.style.filter = t < 1 ? `blur(${(1 - t) * 4}px)` : ''
    })
    head.current!.style.transform = `translate3d(0,${(1 - eOut(enter)) * 20 - exit * 20}vh,0)`
    head.current!.style.opacity = String(Math.min(enter * 2, 1 - exit * 2.4))
    stats.current!.style.opacity = String(range(p, 0.42, 0.55) * Math.max(0, 1 - exit * 2.4))
    stats.current!.style.transform = `translate3d(0,${(1 - eOut(range(p, 0.42, 0.62))) * 10 - exit * 15}vh,0)`
  })

  return (
    <section id="about" className="scene" style={{ height: '280vh' }}>
      <div className="sticky">
        <div className="about-col">
          <div ref={head}>
            <div className="label mono"><span className="red">(01)</span> — About me</div>
            <p className="manifesto">
              {list.map((w, i) => (
                <span
                  key={i}
                  className={'mw' + (RED_WORDS.has(w) ? ' red' : '')}
                  ref={(e) => { if (e) wordsRef.current[i] = e }}
                >
                  {w}
                </span>
              ))}
            </p>
          </div>
          <div className="stats" ref={stats}>
            {about.socials.map((s) => (
              <a key={s.id} className="stat-link" href={s.url} target="_blank" rel="noreferrer" data-cursor="Open">
                <TiltCard className="stat social-stat">
                  <div className="social-top">
                    <span className="social-icon"><SocialIcon id={s.id} /></span>
                    <span className="social-arrow">↗</span>
                  </div>
                  <div className="social-name">{s.name}</div>
                  <div className="stat-label mono">{s.handle}</div>
                </TiltCard>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
