'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from './use-prefers-reduced-motion'

export type Stat = {
  value: number | null
  label: string
  suffix?: string
}

export const STATS: Stat[] = [
  { value: null, label: 'Proyek', suffix: '+' },
  { value: null, label: 'Tahun belajar coding' },
  { value: null, label: 'Sertifikat' },
  { value: null, label: 'CTF diikuti' },
]

const COUNT_DURATION = 1200
const STAGGER = 100

function StatCard({
  value,
  label,
  suffix = '',
  index,
  reduce,
}: {
  value: number
  label: string
  suffix?: string
  index: number
  reduce: boolean
}) {
  const revealRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduce) {
      setCount(value)
      return
    }

    const el = revealRef.current
    if (!el) return

    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return
        observer.disconnect()
        setVisible(true)

        timer = setTimeout(() => {
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / COUNT_DURATION, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * value))
            if (progress < 1) frame = requestAnimationFrame(tick)
          }
          frame = requestAnimationFrame(tick)
        }, index * STAGGER)
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [value, index, reduce])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const shownValue = reduce ? value : count

  return (
    <div
      ref={revealRef}
      className={`stat-reveal${reduce || visible ? ' is-visible' : ''}`}
      style={{ '--i': index } as CSSProperties}
    >
      <div ref={cardRef} className="stat-card" onPointerMove={handlePointerMove}>
        <span className="stat-value" aria-hidden="true">
          {shownValue}
          {suffix}
        </span>
        <span className="stat-label" aria-hidden="true">
          {label}
        </span>
        <span className="sr-only">
          {value} {suffix} {label}
        </span>
      </div>
    </div>
  )
}

export function StatsSection() {
  const reduce = usePrefersReducedMotion()
  const items = STATS.filter((stat): stat is Stat & { value: number } => typeof stat.value === 'number')

  if (items.length === 0) return null

  return (
    <section className="stats-section" aria-label="Statistik">
      <div className="stats-container">
        <div className="stats-grid">
          {items.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              index={index}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  )
}