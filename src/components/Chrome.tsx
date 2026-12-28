import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { onStage, SCENES, scrollToId, lenis } from '../engine/director'
import { profile } from '../data'

/* ───────────────────────── Preloader ───────────────────────── */
export function Preloader({ progress, done }: { progress: number; done: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const shown = useRef({ v: 0 })

  useEffect(() => {
    gsap.to(shown.current, {
      v: progress * 100,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(shown.current.v)).padStart(3, '0')
      },
    })
  }, [progress])

  useEffect(() => {
    if (!done || !root.current) return
    const r = root.current
    const tl = gsap.timeline({ delay: 0.5 })
    gsap.to(shown.current, {
      v: 100, duration: 0.4,
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(shown.current.v)).padStart(3, '0') },
    })
    tl.to(r.querySelectorAll('.pl-line > *'), { yPercent: -110, duration: 0.8, ease: 'expo.in', stagger: 0.05 })
      .to(r.querySelector('.pl-top'), { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, '-=0.1')
      .to(r.querySelector('.pl-bot'), { yPercent: 100, duration: 1.2, ease: 'expo.inOut' }, '<')
      .add(() => window.dispatchEvent(new Event('intro')), '-=0.75')
      .set(r, { display: 'none' })
  }, [done])

  return (
    <div className="preloader" ref={root}>
      <div className="pl-top" />
      <div className="pl-bot" />
      <div className="pl-inner">
        <div className="pl-line mono"><span>Portfolio ©2026 — Priyanshi</span></div>
        <div className="pl-line pl-num"><span ref={num}>000</span></div>

      </div>
    </div>
  )
}

/* ───────────────────────── Cursor ───────────────────────── */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    document.documentElement.classList.add('has-cursor')
    const p = { x: innerWidth / 2, y: innerHeight / 2 }
    const r = { x: p.x, y: p.y }
    const mv = (e: PointerEvent) => {
      p.x = e.clientX
      p.y = e.clientY
      const t = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null
      ring.current!.classList.toggle('big', !!t)
      label.current!.textContent = t?.dataset.cursor || ''
    }
    const tick = () => {
      r.x += (p.x - r.x) * 0.16
      r.y += (p.y - r.y) * 0.16
      dot.current!.style.transform = `translate3d(${p.x}px,${p.y}px,0)`
      ring.current!.style.transform = `translate3d(${r.x}px,${r.y}px,0)`
    }
    window.addEventListener('pointermove', mv)
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener('pointermove', mv)
      gsap.ticker.remove(tick)
    }
  }, [])
  return (
    <>
      <div className="c-dot" ref={dot} />
      <div className="c-ring" ref={ring}><span ref={label} /></div>
    </>
  )
}

/* ───────────────────────── Magnetic ───────────────────────── */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const el = ref.current!
    const inner = el.firstElementChild as HTMLElement
    const xTo = gsap.quickTo(inner, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' })
    const yTo = gsap.quickTo(inner, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' })
    const mv = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      xTo((e.clientX - (b.left + b.width / 2)) * strength)
      yTo((e.clientY - (b.top + b.height / 2)) * strength)
    }
    const lv = () => { xTo(0); yTo(0) }
    el.addEventListener('pointermove', mv)
    el.addEventListener('pointerleave', lv)
    return () => {
      el.removeEventListener('pointermove', mv)
      el.removeEventListener('pointerleave', lv)
    }
  }, [strength])
  return <div className="magnetic" ref={ref}>{children}</div>
}

/** Text that rolls to a duplicate of itself on hover */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-in">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
    </span>
  )
}

/* ───────────────────────── HUD ───────────────────────── */
export function Hud() {
  const bar = useRef<HTMLDivElement>(null)
  const pct = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const introDone = useRef(false)
  const [active, setActive] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onIntro = () => { introDone.current = true }
    window.addEventListener('intro', onIntro, { once: true })
    let lastScene = -1
    const off = onStage((s) => {
      root.current!.classList.toggle('on-red', SCENES[s.scene].id === 'contact' && (s.t === 0 || s.t > 0.6))
      bar.current!.style.transform = `scaleY(${s.progress})`
      pct.current!.textContent = String(Math.round(s.progress * 100)).padStart(2, '0')
      if (s.scene !== lastScene) {
        lastScene = s.scene
        setActive(s.scene)
      }
    })
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    return () => {
      off()
      window.removeEventListener('intro', onIntro)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (!introDone.current) return
    if (menuOpen) lenis?.stop()
    else lenis?.start()
  }, [menuOpen])

  const go = (id: string) => {
    setMenuOpen(false)
    if (introDone.current) lenis?.start()
    scrollToId(id)
  }

  return (
    <div className={'hud' + (menuOpen ? ' menu-open' : '')} ref={root}>
      <header className="hud-top">
        <button className="logo" onClick={() => go('hero')} data-cursor="Top">
          Priyanshi<sup>®</sup>
        </button>
        <nav className="hud-nav" aria-label="Primary">
          {SCENES.slice(1).map((s, i) => (
            <button key={s.id} className={active === i + 1 ? 'on' : ''} onClick={() => go(s.id)}>
              <Roll>{s.label}</Roll>
            </button>
          ))}
        </nav>
        <button
          className={'hud-burger' + (menuOpen ? ' is-open' : '')}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        id="mobile-drawer"
        className={'hud-drawer' + (menuOpen ? ' is-open' : '')}
        aria-hidden={!menuOpen}
        onClick={(e) => { if (e.target === e.currentTarget) setMenuOpen(false) }}
      >
        <nav className="drawer-links" aria-label="Mobile navigation">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              className={active === i ? 'on' : ''}
              onClick={() => go(s.id)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mono">{String(i).padStart(2, '0')}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </nav>
        <div className="drawer-foot mono">
          <a href={`mailto:${profile.email}`} tabIndex={menuOpen ? 0 : -1}>{profile.email}</a>
          <a href={profile.resume} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>Resume ↗</a>
        </div>
      </div>

      <div className="hud-br mono">
        <span ref={pct}>00</span>%
        <div className="hud-rail"><div ref={bar} /></div>
      </div>
    </div>
  )
}

export function Grain() {
  return <div className="grain" aria-hidden />
}

export const site = profile
