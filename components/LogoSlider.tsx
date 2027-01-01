'use client'

import { useEffect, useRef } from 'react'
import type { IconType } from 'react-icons'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SiBurpsuite,
  SiWireshark,
  SiMetasploit,
  SiKalilinux,
  SiPython,
  SiTypescript,
  SiNextdotjs,
  SiSupabase,
  SiJavascript,
  SiCplusplus,
  SiGnubash,
  SiGit,
  SiReact,
  SiTailwindcss,
  SiLinux,
  SiDocker,
} from 'react-icons/si'
import { useLang } from '@/app/use-lang'
import '../app/logo-slider.css'

const LOGOS: { name: string; Icon: IconType }[] = [
  { name: 'Burp Suite', Icon: SiBurpsuite },
  { name: 'Wireshark', Icon: SiWireshark },
  { name: 'Metasploit', Icon: SiMetasploit },
  { name: 'Kali Linux', Icon: SiKalilinux },
  { name: 'Python', Icon: SiPython },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'Supabase', Icon: SiSupabase },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'C++', Icon: SiCplusplus },
  { name: 'Bash', Icon: SiGnubash },
  { name: 'Git', Icon: SiGit },
  { name: 'React', Icon: SiReact },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'Linux', Icon: SiLinux },
  { name: 'Docker', Icon: SiDocker },
]

const COPY = {
  id: 'Tools dan teknologi yang saya gunakan',
  en: 'Tools and technologies I work with',
}

export function LogoSlider() {
  const lang = useLang()
  const sectionRef = useRef<HTMLElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const marquee = marqueeRef.current
    const animation = trackRef.current?.getAnimations()[0]
    if (!marquee || !animation) return

    let frame = 0
    let last = 0
    let target = 1
    const step = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60
      last = now
      const factor = 1 - Math.exp(-6 * dt)
      const next = animation.playbackRate + (target - animation.playbackRate) * factor
      animation.playbackRate = Math.abs(next - target) < 0.005 ? target : next
      if (animation.playbackRate === target) {
        frame = 0
        last = 0
      } else {
        frame = requestAnimationFrame(step)
      }
    }
    const setTarget = (value: number) => {
      target = value
      if (!frame) {
        last = 0
        frame = requestAnimationFrame(step)
      }
    }
    const onEnter = () => setTarget(0)
    const onLeave = () => setTarget(1)

    marquee.addEventListener('mouseenter', onEnter)
    marquee.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      marquee.removeEventListener('mouseenter', onEnter)
      marquee.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)
      const section = sectionRef.current
      const marquee = marqueeRef.current
      if (!section || !marquee) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const tl = gsap.fromTo(
        marquee,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 88%', toggleActions: 'play none none reverse' },
        },
      )
      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className="ls-section" aria-label={COPY[lang]}>
      <div className="ls-container">
        <div className="ls-marquee" ref={marqueeRef}>
          <div className="ls-track" ref={trackRef}>
            {[0, 1].map((copy) => (
              <div className="ls-group" key={copy} aria-hidden={copy === 1 || undefined}>
                {LOGOS.map(({ name, Icon }) => (
                  <div className="ls-item" key={name} title={name}>
                    <Icon className="ls-icon" aria-hidden="true" />
                    <span className="sr-only">{name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
