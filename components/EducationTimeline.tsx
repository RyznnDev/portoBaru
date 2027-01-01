'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LuX } from 'react-icons/lu'
import { useLang, type Localized } from '@/app/use-lang'
import photoUty from '@/app/assets/about.jpeg'
import photoSmk from '@/app/assets/foto1.jpeg'
import photoMtsn from '@/app/assets/foto2.jpeg'

export type EducationItem = {
  id?: number
  school: string
  major: string
  major_en?: string | null
  description?: string | null
  description_en?: string | null
  period: string
  period_en?: string | null
  side: 'left' | 'right'
  icon: string
  photo?: string | null
  photo_alt?: string | null
  photo_alt_en?: string | null
}

type Level = {
  school: string
  major: Localized
  desc: Localized
  period: Localized
  side: 'left' | 'right'
  icon: 'kuliah' | 'smk' | 'mtsn' | string
  photo: StaticImageData | string
  photoAlt: Localized
}

const DEFAULT_LEVELS: Level[] = [
  {
    school: 'Universitas Teknologi Yogyakarta (UTY)',
    major: {
      id: 'S1 Informatika — Fokus pada Cyber Security & Sistem Jaringan',
      en: 'B.Sc. in Informatics — Focus on Cyber Security & Network Systems',
    },
    desc: {
      id: 'Melanjutkan studi S1 Informatika dengan fokus pada keamanan siber dan sistem jaringan. Mendalami cara kerja sistem, menguji kerentanan, dan membangun fondasi yang kuat di bidang security.',
      en: 'Pursuing a B.Sc. in Informatics with a focus on cyber security and network systems. Learning how systems work, testing vulnerabilities, and building a strong foundation in security.',
    },
    period: { id: '2026 — Sekarang', en: '2026 — Present' },
    side: 'left',
    icon: 'kuliah',
    photo: photoUty,
    photoAlt: { id: 'Dokumentasi Universitas Teknologi Yogyakarta', en: 'Universitas Teknologi Yogyakarta documentation' },
  },
  {
    school: 'SMKN 1 Sine',
    major: {
      id: 'Teknik Komputer dan Jaringan (TKJ) — Dasar infrastruktur jaringan, administrasi server, dan perangkat keras',
      en: 'Computer and Network Engineering (TKJ) — Network infrastructure, server administration, and hardware fundamentals',
    },
    desc: {
      id: 'Belajar dasar infrastruktur jaringan, administrasi server, dan perangkat keras. Di sinilah minat pada jaringan dan keamanan sistem mulai berkembang lewat praktik langsung.',
      en: 'Learned network infrastructure fundamentals, server administration, and hardware. This is where my interest in networking and system security grew through hands-on practice.',
    },
    period: { id: '2023 — 2026', en: '2023 — 2026' },
    side: 'right',
    icon: 'smk',
    photo: photoSmk,
    photoAlt: { id: 'Dokumentasi SMKN 1 Sine', en: 'SMKN 1 Sine documentation' },
  },
  {
    school: 'MTsN 8 Ngawi',
    major: {
      id: 'Madrasah Tsanawiyah — Fondasi akademik, literasi digital, dan ketertarikan awal pada teknologi serta jaringan',
      en: 'Islamic Junior High School — Academic foundation, digital literacy, and an early interest in technology and networking',
    },
    desc: {
      id: 'Membangun fondasi akademik dan literasi digital. Mulai tertarik pada teknologi, komputer, dan cara kerja jaringan sejak masa ini.',
      en: 'Built an academic foundation and digital literacy. Started getting interested in technology, computers, and how networks work during this time.',
    },
    period: { id: '2020 — 2023', en: '2020 — 2023' },
    side: 'left',
    icon: 'mtsn',
    photo: photoMtsn,
    photoAlt: { id: 'Dokumentasi MTsN 8 Ngawi', en: 'MTsN 8 Ngawi documentation' },
  },
]

const COPY = {
  id: { close: 'Tutup', detail: 'Lihat detail', docLabel: 'Dokumentasi' },
  en: { close: 'Close', detail: 'View details', docLabel: 'Documentation' },
} as const

function LevelIcon({ kind }: { kind: Level['icon'] }) {
  if (kind === 'kuliah') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="m2 9 10-4.5L22 9l-10 4.5L2 9Z" />
        <path d="M6 11v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3V11" />
        <path d="M22 9v6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 7.5 12 3l8 4.5-8 4.5-8-4.5Z" />
      <path d="M7 9.2V13c0 1.7 2.2 3 5 3s5-1.3 5-3V9.2" />
      <path d="M20 8v5" />
    </svg>
  )
}

function LevelIconMtsn() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 6.5C9.6 5 6.5 4.6 3 5.2v12.3c3.5-.6 6.6-.2 9 1.3 2.4-1.5 5.5-1.9 9-1.3V5.2c-3.5-.6-6.6-.2-9 1.3Z" />
      <path d="M12 6.5v12.3" />
    </svg>
  )
}

function toLevel(e: EducationItem, index: number): Level {
  const fallback = DEFAULT_LEVELS[index % DEFAULT_LEVELS.length]
  return {
    school: e.school,
    major: { id: e.major, en: e.major_en || e.major },
    desc: { id: e.description || '', en: e.description_en || e.description || '' },
    period: { id: e.period, en: e.period_en || e.period },
    side: e.side === 'right' ? 'right' : 'left',
    icon: e.icon || fallback.icon,
    photo: e.photo || fallback.photo,
    photoAlt: { id: e.photo_alt || `Dokumentasi ${e.school}`, en: e.photo_alt_en || `${e.school} documentation` },
  }
}

export function EducationTimeline({ educations }: { educations?: EducationItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const lineRef = useRef<SVGLineElement>(null)
  const trackRef = useRef<SVGLineElement>(null)
  const dotRef = useRef<SVGCircleElement>(null)
  const rowRefs = useRef<(HTMLDivElement | null)[]>([])
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([])
  const pulseRefs = useRef<(HTMLDivElement | null)[]>([])
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [selected, setSelected] = useState<Level | null>(null)
  const lang = useLang()
  const t = COPY[lang]
  const levels: Level[] = educations && educations.length ? educations.map(toLevel) : DEFAULT_LEVELS

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(raf)
  }, [lang])

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)

      const root = rootRef.current
      const svg = svgRef.current
      const line = lineRef.current
      const track = trackRef.current
      const dot = dotRef.current
      if (!root || !svg || !line || !track || !dot) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(line, { strokeDasharray: 'none', strokeDashoffset: 0 })
        gsap.set(dot, { opacity: 0 })
        gsap.set(pulseRefs.current, { scale: 1 })
        return
      }

      let badgeCenters: number[] = []
      const syncRail = () => {
        const svgRect = svg.getBoundingClientRect()
        const { width, height } = svgRect
        const isMobile = window.matchMedia('(max-width: 768px)').matches
        const x = isMobile ? 28 : width / 2
        gsap.set([line, track], { attr: { x1: x, x2: x, y1: 0, y2: height } })
        gsap.set(dot, { attr: { cx: x } })
        gsap.set(line, { strokeDasharray: height })
        badgeCenters = badgeRefs.current.map((badge) => {
          if (!badge) return -1
          const rect = badge.getBoundingClientRect()
          return rect.top + rect.height / 2 - svgRect.top
        })
        return { height, isMobile }
      }

      const { height, isMobile } = syncRail()
      const triggers: ScrollTrigger[] = []

      const rail = gsap.timeline({
        paused: true,
        onUpdate: () => {
          const dotY = Number(dot.getAttribute('cy')) || 0
          badgeCenters.forEach((center, index) => {
            const pulse = pulseRefs.current[index]
            if (!pulse || center < 0) return
            const t = Math.max(0, 1 - Math.abs(dotY - center) / 48)
            gsap.set(pulse, { scale: 1 + 0.22 * t })
          })
        },
      })
      rail.to(line, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
      rail.to(dot, { attr: { cy: () => svg.getBoundingClientRect().height }, opacity: 1, ease: 'none', duration: 1 }, 0)
      gsap.set(line, { strokeDashoffset: height })
      gsap.set(dot, { attr: { cx: isMobile ? 28 : svg.getBoundingClientRect().width / 2, cy: 0 }, opacity: 0 })
      gsap.set(pulseRefs.current, { scale: 1 })

      triggers.push(
        ScrollTrigger.create({
          trigger: root,
          start: 'top 78%',
          end: 'bottom 50%',
          animation: rail,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: syncRail,
        }),
      )

      levels.forEach((level, index) => {
        const row = rowRefs.current[index]
        const badge = badgeRefs.current[index]
        const card = cardRefs.current[index]
        if (!row || !badge || !card) return

        const fromX = isMobile ? 18 : level.side === 'right' ? 28 : -28
        gsap.set(badge, { scale: 0.7, opacity: 0 })
        gsap.set(card, { opacity: 0, x: fromX, y: 16 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        })
        tl.to(badge, { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.35 }, 0)
        tl.to(card, { opacity: 1, x: 0, y: 0, ease: 'power2.out', duration: 0.45 }, 0.04)
        if (tl.scrollTrigger) triggers.push(tl.scrollTrigger)
      })

      return () => {
        triggers.forEach((trigger) => trigger.kill())
        rail.kill()
      }
    },
    { scope: rootRef },
  )

  return (
    <div ref={rootRef} className="edu-timeline">
      <svg ref={svgRef} className="edu-rail" aria-hidden="true">
        <defs>
          <filter id="edu-dot-glow" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <line ref={trackRef} className="edu-rail-track" />
        <line ref={lineRef} className="edu-rail-line" />
        <circle ref={dotRef} className="edu-rail-dot" r="7" filter="url(#edu-dot-glow)" />
      </svg>

      {levels.map((level, index) => (
        <div
          key={level.school}
          ref={(el) => {
            rowRefs.current[index] = el
          }}
          className="edu-row"
          data-side={level.side}
        >
          <div className="edu-badge-wrap">
            <div
              ref={(el) => {
                pulseRefs.current[index] = el
              }}
              className="edu-badge-scale"
            >
              <div
                ref={(el) => {
                  badgeRefs.current[index] = el
                }}
                className="edu-badge"
              >
                {level.icon === 'mtsn' ? <LevelIconMtsn /> : <LevelIcon kind={level.icon} />}
              </div>
            </div>
          </div>

          <div className="edu-connector" aria-hidden="true" />

          <button
            ref={(el) => {
              cardRefs.current[index] = el
            }}
            type="button"
            className="edu-card"
            onClick={() => setSelected(level)}
            aria-haspopup="dialog"
            aria-label={`${t.detail}: ${level.school}`}
          >
            <h3 className="edu-school">{level.school}</h3>
            <p className="edu-major">{level.major[lang]}</p>
            <div className="edu-card-footer">
              <p className="edu-period">{level.period[lang]}</p>
              <span className="edu-card-cta" aria-hidden="true">{t.detail}</span>
            </div>
          </button>
        </div>
      ))}

      {selected && (
        <div className="edu-modal" role="dialog" aria-modal="true" aria-label={selected.school}>
          <button type="button" className="edu-modal-backdrop" aria-label={t.close} onClick={() => setSelected(null)} />
          <div className="edu-modal-panel">
            <button type="button" className="edu-modal-close" onClick={() => setSelected(null)} aria-label={t.close}>
              <LuX />
            </button>
            <div className="edu-modal-body">
              <p className="edu-modal-period">{selected.period[lang]}</p>
              <h3 className="edu-modal-title">{selected.school}</h3>
              <p className="edu-modal-major">{selected.major[lang]}</p>
              <p className="edu-modal-desc">{selected.desc[lang]}</p>
            </div>
            <div className="edu-modal-media">
              <Image
                src={selected.photo}
                alt={selected.photoAlt[lang]}
                fill
                sizes="(max-width: 760px) 100vw, 860px"
                className="edu-modal-img"
              />
              <span className="edu-modal-badge">{t.docLabel}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
