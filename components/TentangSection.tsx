'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type TouchEvent as ReactTouchEvent } from 'react'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang, type Localized } from '@/app/use-lang'
import { usePrefersReducedMotion } from '@/app/use-prefers-reduced-motion'
import { VIEWPORT, slideVariants, staggerVariants, useDirectionalVariants, useScrollDirection, zoomVariants } from './motion-variants'
import { SiBurpsuite, SiCplusplus, SiGnubash, SiJavascript, SiKalilinux, SiMetasploit, SiNextdotjs, SiPython, SiSupabase, SiTypescript, SiWireshark } from 'react-icons/si'
import { TbDatabaseSearch, TbRadar2, TbWorldSearch } from 'react-icons/tb'
import frontPhoto from '@/app/assets/foto1.jpeg'
import backPhoto from '@/app/assets/foto2.jpeg'
import type { ApiProfile, ApiTechStack, ApiTool } from '@/lib/api'

type CardCustom = { direction: number; slide: boolean }

const EASE = [0.22, 1, 0.36, 1] as const
const PHOTO_VARIANTS = zoomVariants(0.85, 0.8)
const HEADER_VARIANTS = slideVariants(-60, 0.6)
const GRID_VARIANTS = staggerVariants(0.12)
const CARD_VARIANTS: Variants = {
  hidden: ({ direction, slide }: CardCustom) =>
    slide ? { opacity: 0, x: direction * 56, scale: 0.98 } : { opacity: 0, scale: 0.84, x: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.55, ease: EASE },
  },
  exit: ({ direction }: CardCustom) => ({
    opacity: 0,
    scale: 0.98,
    x: -direction * 56,
    transition: { duration: 0.32, ease: EASE },
  }),
}

type Tool = {
  name: string
  desc: Localized
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  color: string
}

const TOOL_ITEMS: Tool[] = [
  { name: 'Nmap', desc: { id: 'Memindai jaringan dan port', en: 'Scans networks and ports' }, icon: TbRadar2, color: '#60a5fa' },
  { name: 'Burp Suite', desc: { id: 'Menguji keamanan web', en: 'Tests web security' }, icon: SiBurpsuite, color: '#ff6633' },
  { name: 'Wireshark', desc: { id: 'Menganalisis paket jaringan', en: 'Analyzes network packets' }, icon: SiWireshark, color: '#1679a7' },
  { name: 'sqlmap', desc: { id: 'Menguji SQL injection', en: 'Tests for SQL injection' }, icon: TbDatabaseSearch, color: '#f59e0b' },
  { name: 'Metasploit', desc: { id: 'Framework uji penetrasi', en: 'Penetration testing framework' }, icon: SiMetasploit, color: '#2a7fba' },
  { name: 'Kali Linux', desc: { id: 'Sistem operasi pentest', en: 'Pentest operating system' }, icon: SiKalilinux, color: '#557c94' },
  { name: 'Nikto', desc: { id: 'Memindai web server', en: 'Scans web servers' }, icon: TbWorldSearch, color: '#a78bfa' },
]

const STACK_ITEMS: Tool[] = [
  { name: 'Python', desc: { id: 'Skrip dan otomasi', en: 'Scripting and automation' }, icon: SiPython, color: '#3776ab' },
  { name: 'TypeScript', desc: { id: 'JavaScript bertipe data', en: 'Typed JavaScript' }, icon: SiTypescript, color: '#3178c6' },
  { name: 'Next.js', desc: { id: 'Framework web React', en: 'React web framework' }, icon: SiNextdotjs, color: '#e4e4e7' },
  { name: 'Supabase', desc: { id: 'Database dan autentikasi', en: 'Database and authentication' }, icon: SiSupabase, color: '#3ecf8e' },
  { name: 'JavaScript', desc: { id: 'Bahasa di browser', en: 'The language of the browser' }, icon: SiJavascript, color: '#f7df1e' },
  { name: 'C / C++', desc: { id: 'Pemrograman rendah', en: 'Low-level programming' }, icon: SiCplusplus, color: '#00599c' },
  { name: 'Bash', desc: { id: 'Skrip terminal Linux', en: 'Linux terminal scripting' }, icon: SiGnubash, color: '#4eaa25' },
]

type TabId = 'tools' | 'stack'
const TABS: { id: TabId; label: Localized }[] = [
  { id: 'tools', label: { id: 'Tools', en: 'Tools' } },
  { id: 'stack', label: { id: 'Tech Stack', en: 'Tech Stack' } },
]

const COPY = {
  id: {
    photoSwapAria: 'Ganti foto depan',
    photoAlt1: 'Foto Ryan Eka Faizal',
    photoAlt2: 'Foto alternatif Ryan Eka Faizal',
    photoCaption1: 'Foto 1',
    photoCaption2: 'Foto 2',
    photoHint: 'Klik untuk ganti foto',
    eyebrow: 'ABOUT ME',
    title: 'Sekilas Tentang Saya',
    desc: 'Halo, saya Ryan Eka Faizal, mahasiswa Informatika di Universitas Teknologi Yogyakarta. Berbekal latar belakang TKJ, saya mendalami Cyber Security: memahami celah, menguji sistem, dan melindunginya.',
    tabsAria: 'Kategori tools dan tech stack',
  },
  en: {
    photoSwapAria: 'Swap front photo',
    photoAlt1: 'Photo of Ryan Eka Faizal',
    photoAlt2: 'Alternative photo of Ryan Eka Faizal',
    photoCaption1: 'Photo 1',
    photoCaption2: 'Photo 2',
    photoHint: 'Click to swap photo',
    eyebrow: 'ABOUT ME',
    title: 'A Glimpse About Me',
    desc: "Hi, I'm Ryan Eka Faizal, an Informatics student at Universitas Teknologi Yogyakarta. With a Computer and Network Engineering (TKJ) background, I focus on Cyber Security: understanding vulnerabilities, testing systems, and protecting them.",
    tabsAria: 'Tools and tech stack categories',
  },
} as const

type Props = { profile?: ApiProfile | null; tools?: ApiTool[]; techStacks?: ApiTechStack[] }
export function TentangSection({ profile }: Props) {
  const lang = useLang()
  const reduce = usePrefersReducedMotion()
  const scrollDirection = useScrollDirection()
  const alwaysAnimateCard = useCallback(
    (custom?: unknown) => Boolean((custom as CardCustom | undefined)?.slide),
    [],
  )
  const photoVariants = useDirectionalVariants(PHOTO_VARIANTS, scrollDirection, reduce)
  const headerVariants = useDirectionalVariants(HEADER_VARIANTS, scrollDirection, reduce)
  const gridVariants = useDirectionalVariants(GRID_VARIANTS, scrollDirection, reduce)
  const cardVariants = useDirectionalVariants(CARD_VARIANTS, scrollDirection, reduce, alwaysAnimateCard)
  const t = COPY[lang]
  const [activeTab, setActiveTab] = useState<TabId>('tools')
  const [direction, setDirection] = useState(1)
  const [tabSwitching, setTabSwitching] = useState(false)
  const [frontIsFirst, setFrontIsFirst] = useState(true)
  const [swapping, setSwapping] = useState(false)
  const swapTimer = useRef<number | null>(null)
  const touchStart = useRef<number | null>(null)
  const stackRef = useRef<HTMLSpanElement | null>(null)
  useEffect(() => {
    return () => {
      if (swapTimer.current !== null) window.clearTimeout(swapTimer.current)
    }
  }, [])

  const triggerSwap = () => {
    if (swapping) return
    if (reduce) {
      setFrontIsFirst((v) => !v)
      return
    }
    setSwapping(true)
    swapTimer.current = window.setTimeout(() => {
      setFrontIsFirst((v) => !v)
      setSwapping(false)
    }, 700)
  }


  const sectionRef = useRef<HTMLElement>(null)
  const descRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tabsWrapRef = useRef<HTMLDivElement | null>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  const items = (activeTab === 'tools' ? TOOL_ITEMS : STACK_ITEMS).slice(0, 3)
  const cardCustom: CardCustom = { direction, slide: tabSwitching }

  useEffect(() => {
    const update = () => {
      const index = TABS.findIndex((tab) => tab.id === activeTab)
      const el = tabRefs.current[index]
      const wrap = tabsWrapRef.current
      if (!el || !wrap) return
      const wrapRect = wrap.getBoundingClientRect()
      const elRect = el.getBoundingClientRect()
      setIndicator({ left: elRect.left - wrapRect.left + wrap.scrollLeft, width: elRect.width })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [activeTab, lang])

  const selectTab = (id: TabId) => {
    if (id === activeTab) return
    setDirection(id === 'stack' ? 1 : -1)
    setTabSwitching(true)
    setActiveTab(id)
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const nextIndex = event.key === 'ArrowRight' ? (index + 1) % TABS.length : (index - 1 + TABS.length) % TABS.length
    selectTab(TABS[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  const onPhotoKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    triggerSwap()
  }

  const onPhotoTouchStart = (e: ReactTouchEvent<HTMLButtonElement>) => {
    touchStart.current = e.touches[0]?.clientX ?? null
  }
  const onPhotoTouchEnd = (e: ReactTouchEvent<HTMLButtonElement>) => {
    if (touchStart.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStart.current
    const delta = endX - touchStart.current
    touchStart.current = null
    if (Math.abs(delta) > 45) triggerSwap()
  }

  const onPhotoPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    const stack = stackRef.current
    if (!stack) return
    const rect = stack.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    stack.style.setProperty('--px', `${x}%`)
    stack.style.setProperty('--py', `${y}%`)
    stack.classList.add('is-lit')
  }

  const onPhotoPointerLeave = () => {
    stackRef.current?.classList.remove('is-lit')
  }

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)
      const desc = descRef.current
      if (!desc) return

      const chars = Array.from(desc.querySelectorAll<HTMLElement>('.about-desc-char'))
      if (!chars.length) return

      if (reduce) {
        gsap.set(chars, { clearProps: 'color' })
        chars.forEach((c) => c.classList.add('is-lit'))
        return () => {
          chars.forEach((c) => c.classList.remove('is-lit'))
          gsap.set(chars, { clearProps: 'color' })
        }
      }

      const styles = getComputedStyle(desc)
      const dim = styles.getPropertyValue('--about-desc-dim').trim() || '#52525b'
      const lit = styles.getPropertyValue('--about-desc-lit').trim() || '#ffffff'

      const tween = gsap.fromTo(
        chars,
        { color: dim },
        {
          color: lit,
          ease: 'none',
          stagger: { each: 1, from: 0 },
          scrollTrigger: {
            trigger: desc,
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      )

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(chars, { clearProps: 'color' })
      }
    },
    { scope: sectionRef, dependencies: [reduce, lang] },
  )

  return (
    <section id="tentang" className="about-section" ref={sectionRef}>
      <div className="about-container">
        <div className="about-layout">
          <div className="about-photo-col">
            <button
              type="button"
              className="about-photo-card"
              onClick={triggerSwap}
              onKeyDown={onPhotoKeyDown}
              onTouchStart={onPhotoTouchStart}
              onTouchEnd={onPhotoTouchEnd}
              onPointerMove={onPhotoPointerMove}
              onPointerLeave={onPhotoPointerLeave}
              aria-label={t.photoSwapAria}
            >
              <motion.span
                className="about-photo-tilt"
                initial={reduce ? false : 'hidden'}
                whileInView="visible"
                viewport={VIEWPORT}
              >
                <motion.span
                  ref={stackRef}
                  className={`about-photo-stack${swapping ? ' is-swapping' : ''}`}
                  variants={photoVariants}
                >
                  <span className={`about-photo-slot${frontIsFirst ? ' is-front' : ' is-back'}`}>
                    <Image src={frontPhoto} alt={t.photoAlt1} fill sizes="(max-width: 900px) 72vw, 280px" className="about-photo-img" />
                    <span className="about-photo-glow" aria-hidden="true" />
                    <span className="about-photo-caption">{t.photoCaption1}</span>
                  </span>
                  <span className={`about-photo-slot${frontIsFirst ? ' is-back' : ' is-front'}`}>
                    <Image src={backPhoto} alt={t.photoAlt2} fill sizes="(max-width: 900px) 72vw, 280px" className="about-photo-img" />
                    <span className="about-photo-glow" aria-hidden="true" />
                    <span className="about-photo-caption">{t.photoCaption2}</span>
                  </span>
                </motion.span>
              </motion.span>
              <span className="about-photo-hint">{t.photoHint}</span>
            </button>
          </div>

          <div className="about-main">
            <motion.div
              className="about-header"
              initial={reduce ? false : 'hidden'}
              whileInView="visible"
              viewport={VIEWPORT}
            >
              <motion.div variants={headerVariants}>
                <p className="about-eyebrow">{t.eyebrow}</p>
                <h2 className="about-title">{t.title}</h2>
              </motion.div>
            </motion.div>
            <div className="about-desc-wrap" ref={descRef}>
              {(() => {
                const text = (lang === 'en' ? profile?.about_text_en : profile?.about_text) || t.desc
                const paragraphs = text.replace(/\r\n/g, '\n').split(/\n+/).map((p) => p.trim()).filter(Boolean)
                return (
                  <>
                    <span className="sr-only">{text}</span>
                    <div aria-hidden="true">
                      {paragraphs.map((para, pIdx) => (
                        <p className="about-desc" key={`${lang}-p-${pIdx}`}>
                          {para.split(/(\s+)/).map((part, index) =>
                            /^\s+$/.test(part) ? (
                              part
                            ) : (
                              <span className="about-desc-word" key={`${lang}-${pIdx}-${index}`}>
                                {Array.from(part).map((char, charIndex) => (
                                  <span className="about-desc-char" key={charIndex}>
                                    {char}
                                  </span>
                                ))}
                              </span>
                            ),
                          )}
                        </p>
                      ))}
                    </div>
                  </>
                )
              })()}
            </div>

            <div id="tools" className="about-tools-block">
              <div ref={tabsWrapRef} className="about-tabs" role="tablist" aria-label={t.tabsAria}>
                {TABS.map((tab, index) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => { tabRefs.current[index] = el }}
                      type="button"
                      role="tab"
                      id={`about-tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls="about-tabpanel"
                      tabIndex={isActive ? 0 : -1}
                      className={`about-tab${isActive ? ' is-active' : ''}`}
                      onClick={() => selectTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                    >
                      {tab.label[lang]}
                    </button>
                  )
                })}
                <span className="about-tab-indicator" style={{ left: indicator.left, width: indicator.width }} aria-hidden="true" />
              </div>

              <div className="about-cards-area">
                <AnimatePresence mode="wait" custom={cardCustom}>
                  <motion.div
                    key={activeTab}
                    id="about-tabpanel"
                    role="tabpanel"
                    aria-labelledby={`about-tab-${activeTab}`}
                    className="about-cards-grid"
                    custom={cardCustom}
                    variants={gridVariants}
                    initial={reduce ? false : 'hidden'}
                    whileInView="visible"
                    exit="exit"
                    viewport={VIEWPORT}
                    onAnimationComplete={() => setTabSwitching(false)}
                  >
                    {items.map((item) => {
                      const Icon = item.icon
                      return (
                        <motion.article
                          key={item.name}
                          className="about-skill-card"
                          custom={cardCustom}
                          variants={cardVariants}
                        >
                          <span className="about-skill-icon" style={{ color: item.color }} aria-hidden="true">
                            <Icon className="about-skill-icon-svg" aria-hidden />
                          </span>
                          <div className="about-skill-info">
                            <h3 className="about-skill-name">{item.name}</h3>
                            <p className="about-skill-desc">{item.desc[lang]}</p>
                          </div>
                        </motion.article>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
