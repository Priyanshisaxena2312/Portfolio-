import { useMemo, useRef } from 'react'
import { projects } from '../data'
import { useScene, range, eInOut, eOut } from '../engine/hooks'
import { Roll } from '../components/Chrome'

/* A red perspective floor that rushes forward while she types. */
export function WorkBack() {
  const root = useRef<HTMLDivElement>(null)
  const floor = useRef<HTMLDivElement>(null)
  useScene('work', ({ p, vis }) => {
    root.current!.style.opacity = String(vis)
    root.current!.style.visibility = vis <= 0 ? 'hidden' : 'visible'
    floor.current!.style.backgroundPosition = `0 ${p * 2400}px, 0 0`
  })
  return (
    <div className="work-back" ref={root}>
      <div className="floor-wrap"><div className="floor" ref={floor} /></div>
    </div>
  )
}

function Visual({ kind }: { kind: 'gauge' | 'heatmap' | 'outfit' | 'planner' }) {
  const cells = useMemo(() => Array.from({ length: 84 }, () => Math.random()), [])
  if (kind === 'gauge')
    return (
      <div className="vis vis-gauge">
        <svg viewBox="0 0 200 120">
          <path d="M20,110 A80,80 0 0,1 180,110" className="g-bg" />
          <path d="M20,110 A80,80 0 0,1 180,110" className="g-fg" />
        </svg>
        <div className="g-score"><b>94</b><span className="mono">AI INSIGHT SCORE</span></div>
        <div className="g-rows">
          {['Thread sentiment analysis', 'Key argument extraction', 'Topic clustering', 'Live debate summary'].map((r, i) => (
            <div key={r} className={'g-row' + (i % 2 === 0 ? ' hot' : '')}>
              <span className="dot" />{r}<span className="mono">{i % 2 === 0 ? 'ACTIVE' : 'LIVE'}</span>
            </div>
          ))}
        </div>
      </div>
    )
  if (kind === 'heatmap')
    return (
      <div className="vis vis-heat">
        <div className="heat-grid">
          {cells.map((v, i) => (
            <span key={i} style={{ ['--v' as any]: v, animationDelay: `${(i % 12) * 0.12 + Math.floor(i / 12) * 0.05}s` }} />
          ))}
        </div>
        <div className="heat-legend mono"><span>CLEAR</span><i /><span>PEAK TRAFFIC</span></div>
      </div>
    )
  if (kind === 'planner')
    return (
      <div className="vis vis-planner">
        <div className="planner-head mono">
          <span>STUDYWELL</span>
          <span>SM-2 · ML</span>
        </div>
        <div className="planner-days mono" aria-hidden="true">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} className={i === 2 ? 'today' : i < 2 ? 'done' : ''}>{d}</span>
          ))}
        </div>
        <div className="g-rows">
          {[
            { t: 'SM-2 Revision', s: 'DUE', hot: true },
            { t: 'Pomodoro Focus', s: 'STREAK', hot: false },
            { t: 'ML Time Estimate', s: 'LOCAL', hot: true },
            { t: 'Smart Timetable', s: 'SYNCED', hot: false },
          ].map((item) => (
            <div key={item.t} className={'g-row' + (item.hot ? ' hot' : '')}>
              <span className="dot" />{item.t}<span className="mono">{item.s}</span>
            </div>
          ))}
        </div>
        <div className="planner-prog">
          <div className="planner-prog-top mono"><span>WEEKLY GOAL</span><span>75%</span></div>
          <div className="planner-bar"><i /></div>
        </div>
      </div>
    )
  return (
    <div className="vis vis-outfit">
      <div className="chat mono">“Minimal editorial shots, burgundy & ivory palette.”</div>
      <div className="look">
        <span className="pc top" />
        <span className="pc bottom" />
        <span className="pc shoe" />
        <span className="pc bag" />
      </div>
      <div className="chat chat-ai mono">✦ AI tagged &amp; curated · 24 visual matches</div>
    </div>
  )
}

export default function Work() {
  const cards = useRef<HTMLDivElement[]>([])
  const head = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const N = projects.length

  useScene('work', ({ enter, p, exit }) => {
    // deck with a little dwell on each card
    const raw = range(p, 0.06, 0.94) * (N - 1)
    const base = Math.floor(raw)
    const q = Math.min(N - 1, base + eInOut(raw - base))
    cards.current.forEach((c, i) => {
      const d = q - i
      let z, y, rx, op, sc
      if (d <= 0) {
        z = d * 300
        y = d * 3.2
        rx = d * -4
        sc = 1
        op = Math.max(0, 1 + d * 0.38)
      } else {
        z = d * 900
        y = -d * 12
        rx = d * 28
        sc = 1
        op = Math.max(0, 1 - d * 1.8)
      }
      const intro = eOut(range(enter, 0.4, 1))
      const ex = exit
      c.style.transform = `translate3d(${-ex * 40}vw,${y + (1 - intro) * 60}vh,${z}px) rotateX(${rx}deg) rotateY(${(1 - intro) * -25 + ex * -20}deg) scale(${sc})`
      c.style.opacity = String(op * Math.min(1, intro * 1.4))
      c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10) + (d > 0 ? -50 : 0))
      c.style.pointerEvents = Math.abs(d) < 0.4 ? 'auto' : 'none'
    })
    const idx = Math.round(q)
    count.current!.textContent = String(idx + 1).padStart(2, '0')
    bar.current!.style.transform = `scaleX(${q / (N - 1)})`
    head.current!.style.opacity = String(Math.min(1, enter * 1.6) * Math.max(0, 1 - exit * 2.4))
  })

  return (
    <section id="work" className="scene" style={{ height: '460vh' }}>
      <div className="sticky">
        <div className="work-head" ref={head}>
          <div className="label mono"><span className="red">(02)</span> — Selected work</div>
          <div className="work-count">
            <span ref={count}>01</span><span className="of">/ 0{N}</span>
          </div>
          <div className="work-bar"><div ref={bar} /></div>
        </div>

        <div className="deck">
          {projects.map((pr, i) => (
            <div className="card" key={pr.no} ref={(e) => { if (e) cards.current[i] = e }}>
              <div className="card-info">
                <div className="card-top mono">
                  <span className="red">{pr.no}</span>
                  <span>{pr.kind}</span>
                </div>
                <h3>{pr.name}</h3>
                <p>{pr.desc}</p>
                <div className="chips">
                  {pr.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="card-links">
                  {'live' in pr && pr.live && (
                    <a className="card-link card-link-live" href={pr.live} target="_blank" rel="noreferrer" data-cursor="Live">
                      <Roll>Live Demo</Roll> <span>↗</span>
                    </a>
                  )}
                  <a className="card-link" href={pr.link} target="_blank" rel="noreferrer" data-cursor="Code">
                    <Roll>View on GitHub</Roll> <span>↗</span>
                  </a>
                </div>
              </div>
              <Visual kind={pr.visual} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
