'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { motion, type MotionProps } from 'motion/react'
import heroPhoto from './assets/hero.png'
import { TerminalCard } from './terminal-card'
import { usePrefersReducedMotion } from './use-prefers-reduced-motion'

const ROLE_TEXT = 'Penetration Tester'
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const BRUSH_RADIUS = 70
const TRAIL_MS = 800

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'pendidikan', label: 'Pendidikan' },
] as const

type SectionId = (typeof NAV_ITEMS)[number]['id']

function subscribeTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

function getThemeSnapshot(): 'dark' | 'light' {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function getServerThemeSnapshot(): 'dark' | 'light' {
  return 'dark'
}

type CircleTransition = {
  x: number
  y: number
  size: number
  color: string
}

function GitHub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}
function Instagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function TikTok() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 3c.4 2.3 1.6 3.9 3.8 4.7.6.2 1.2.3 1.8.3v3.1c-1.9 0-3.6-.6-5.1-1.7v5.9a5.8 5.8 0 1 1-5.8-5.8c.4 0 .8 0 1.2.1v3.2a2.7 2.7 0 1 0 1.5 2.5V3H14Z" />
    </svg>
  )
}
function Sun() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8 6 18M18 6l1.8-1.8" />
    </svg>
  )
}
function Moon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18" aria-hidden="true">
      <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z" />
    </svg>
  )
}

export function Hero() {
  const reduce = usePrefersReducedMotion()
  const [typed, setTyped] = useState(ROLE_TEXT)
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot)
  const [circle, setCircle] = useState<CircleTransition | null>(null)
  const [activeSection, setActiveSection] = useState<SectionId>('beranda')
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const linksWrapRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({
    beranda: null,
    tentang: null,
    pendidikan: null,
  })

  useEffect(() => {
    const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const top = visible[0]
        if (!top) return
        const match = NAV_ITEMS.find((item) => item.id === top.target.id)
        if (match) setActiveSection(match.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 1] },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateIndicator = () => {
      const link = linkRefs.current[activeSection]
      const indicator = indicatorRef.current
      if (!link || !indicator) return
      indicator.style.width = `${link.offsetWidth}px`
      indicator.style.height = `${link.offsetHeight}px`
      indicator.style.transform = `translate3d(${link.offsetLeft}px, ${link.offsetTop}px, 0)`
      indicator.style.opacity = '1'
    }

    const raf = requestAnimationFrame(updateIndicator)
    const wrap = linksWrapRef.current
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateIndicator) : null
    if (wrap && resizeObserver) resizeObserver.observe(wrap)
    document.fonts?.ready.then(updateIndicator).catch(() => {})

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver?.disconnect()
    }
  }, [activeSection])

  useEffect(() => {
    if (reduce) return
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>
    let len = ROLE_TEXT.length
    let mode: 'type' | 'delete' | 'hold' = 'hold'

    const tick = () => {
      if (cancelled) return
      if (mode === 'hold') {
        mode = 'delete'
        timer = setTimeout(tick, 2200)
        return
      }
      if (mode === 'delete') {
        len -= 1
        setTyped(ROLE_TEXT.slice(0, Math.max(0, len)))
        if (len <= 0) {
          mode = 'type'
          timer = setTimeout(tick, 350)
        } else {
          timer = setTimeout(tick, 38)
        }
        return
      }
      len += 1
      setTyped(ROLE_TEXT.slice(0, len))
      if (len >= ROLE_TEXT.length) {
        mode = 'hold'
        timer = setTimeout(tick, 2400)
      } else {
        timer = setTimeout(tick, 60)
      }
    }

    timer = setTimeout(tick, 2200)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [reduce])

  useEffect(() => {
    const canvas = canvasRef.current
    const img = imgRef.current
    if (!canvas || !img) return
    const ctx = canvas.getContext('2d')
    const mask = document.createElement('canvas')
    const mctx = mask.getContext('2d')
    const brush = document.createElement('canvas')
    const bctx = brush.getContext('2d')
    if (!ctx || !mctx || !bctx) return

    type Stamp = { x: number; y: number; t: number }
    const stamps: Stamp[] = []
    let last: { x: number; y: number } | null = null
    let dpr = window.devicePixelRatio || 1
    let cw = 0
    let ch = 0
    let raf = 0
    let running = false
    let lastTouchAt = 0

    const buildBrush = () => {
      const size = Math.max(2, Math.ceil(BRUSH_RADIUS * 2 * dpr))
      brush.width = size
      brush.height = size
      const r = size / 2
      const g = bctx.createRadialGradient(r, r, 0, r, r, r)
      g.addColorStop(0, 'rgba(255,255,255,1)')
      g.addColorStop(0.45, 'rgba(255,255,255,0.85)')
      g.addColorStop(0.75, 'rgba(255,255,255,0.35)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      bctx.fillStyle = g
      bctx.fillRect(0, 0, size, size)
    }

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect()
      const nextDpr = window.devicePixelRatio || 1
      const w = Math.max(1, Math.round(rect.width * nextDpr))
      const h = Math.max(1, Math.round(rect.height * nextDpr))
      cw = rect.width
      ch = rect.height
      if (canvas.width !== w || canvas.height !== h || dpr !== nextDpr) {
        dpr = nextDpr
        canvas.width = w
        canvas.height = h
        mask.width = w
        mask.height = h
        buildBrush()
      }
    }

    const draw = (now: number) => {
      syncSize()
      let write = 0
      for (let read = 0; read < stamps.length; read++) {
        const s = stamps[read]
        if (now - s.t < TRAIL_MS) stamps[write++] = s
      }
      stamps.length = write

      mctx.setTransform(1, 0, 0, 1, 0, 0)
      mctx.globalCompositeOperation = 'source-over'
      mctx.globalAlpha = 1
      mctx.clearRect(0, 0, mask.width, mask.height)
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const d = BRUSH_RADIUS * 2
      for (let i = 0; i < stamps.length; i++) {
        const s = stamps[i]
        const k = 1 - (now - s.t) / TRAIL_MS
        mctx.globalAlpha = k * k
        mctx.drawImage(brush, s.x - BRUSH_RADIUS, s.y - BRUSH_RADIUS, d, d)
      }
      mctx.globalAlpha = 1

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (stamps.length > 0 && img.complete && img.naturalWidth > 0) {
        const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight)
        const dw = img.naturalWidth * scale
        const dh = img.naturalHeight * scale
        const dx = (cw - dw) / 2
        const dy = ch - dh
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.drawImage(img, dx, dy, dw, dh)
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.globalCompositeOperation = 'destination-in'
        ctx.drawImage(mask, 0, 0)
        ctx.globalCompositeOperation = 'source-over'
      }
    }

    const loop = (now: number) => {
      draw(now)
      if (stamps.length > 0) {
        raf = requestAnimationFrame(loop)
      } else {
        running = false
      }
    }

    const start = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    const addPoint = (clientX: number, clientY: number, connect: boolean) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const inside =
        clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
      if (!inside) {
        last = null
        return
      }
      const x = clientX - rect.left
      const y = clientY - rect.top
      const now = performance.now()
      if (connect && last) {
        const dist = Math.hypot(x - last.x, y - last.y)
        const steps = Math.max(1, Math.ceil(dist / 10))
        for (let i = 1; i <= steps; i++) {
          stamps.push({
            x: last.x + ((x - last.x) * i) / steps,
            y: last.y + ((y - last.y) * i) / steps,
            t: now,
          })
        }
      } else {
        stamps.push({ x, y, t: now })
      }
      last = { x, y }
      start()
    }

    const onMouseMove = (e: MouseEvent) => {
      if (performance.now() - lastTouchAt < 600) return
      addPoint(e.clientX, e.clientY, true)
    }
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) last = null
    }
    const onTouchStart = (e: TouchEvent) => {
      lastTouchAt = performance.now()
      const t = e.changedTouches[0]
      if (t) addPoint(t.clientX, t.clientY, false)
    }
    const onTouchMove = (e: TouchEvent) => {
      lastTouchAt = performance.now()
      const t = e.touches[0] || e.changedTouches[0]
      if (t) addPoint(t.clientX, t.clientY, true)
    }
    const onTouchEnd = (e: TouchEvent) => {
      lastTouchAt = performance.now()
      if (e.touches.length === 0) last = null
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseout', onMouseOut)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)

    if (reduce) {
      setCircle(null)
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const size =
      Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) * 2 + 40
    setCircle({ x, y, size, color: next === 'light' ? '#f6f7f2' : '#000000' })
  }

  const fade = (delay: number): Pick<MotionProps, 'initial' | 'animate' | 'transition'> =>
    reduce
      ? {
          initial: false,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        }

  return (
    <section id="beranda" className="hero-root" data-theme={theme} suppressHydrationWarning>
      {circle && (
        <motion.div
          aria-hidden="true"
          className="theme-circle"
          style={{
            left: circle.x,
            top: circle.y,
            marginLeft: -circle.size / 2,
            marginTop: -circle.size / 2,
            width: circle.size,
            height: circle.size,
            background: circle.color,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          onAnimationComplete={() => setCircle(null)}
        />
      )}

      <nav className="hero-nav" aria-label="Navigasi utama">
        <motion.div className="hero-nav-pill" {...fade(0)}>
          <div className="hero-nav-links" ref={linksWrapRef}>
            <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el
                  }}
                  href={`#${item.id}`}
                  className={`nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <span className="nav-divider" aria-hidden="true" />

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
          >
            <span className="icon-sun"><Sun /></span>
            <span className="icon-moon"><Moon /></span>
          </button>
        </motion.div>
      </nav>

      <div className="hero-container">
        <div className="hero-body">
          <motion.div className="hero-left" {...fade(0.15)}>
            <p className="eyebrow">HALO, SAYA</p>
            <h1 className="hero-name">Ryan Eka Faizal</h1>
            <div className="role-wrap" aria-live="polite" aria-label={ROLE_TEXT}>
              <p className="role" aria-hidden="true">
                <span className="role-prompt">~/ </span>
                {typed}
                <motion.span
                  className="role-cursor"
                  animate={reduce ? { opacity: 1 } : { opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                />
              </p>
            </div>
            <p className="hero-desc">
              Saya membangun perangkat lunak yang rapi, aman, dan berguna.
            </p>
            <div className="hero-cta">
              <a className="btn solid" href="#karya">Lihat karya</a>
              <a className="btn" href="#">Unduh CV</a>
            </div>
            <div className="socials">
              <a className="soc" href="#" aria-label="GitHub"><GitHub /></a>
              <a className="soc" href="#" aria-label="Instagram"><Instagram /></a>
              <a className="soc" href="#" aria-label="TikTok"><TikTok /></a>
            </div>
          </motion.div>

          <div className="hero-right">
            <motion.div
              className="hero-photo-wrap"
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE, delay: 0.3 }}
            >
              <div className="photo-frame">
                <Image
                  ref={imgRef}
                  className="photo"
                  src={heroPhoto}
                  alt="Foto Ryan Eka Faizal"
                  sizes="(max-width: 1023px) 92vw, 640px"
                  priority
                />
                <canvas ref={canvasRef} className="photo-canvas" aria-hidden="true" />
              </div>
              <motion.div className="hero-terminal-wrap" {...fade(0.45)}>
                <TerminalCard />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
