'use client'

import { useState } from 'react'
import Image from 'next/image'
import frontPhoto from './assets/foto1.jpeg'
import backPhoto from './assets/foto2.jpeg'
import { usePrefersReducedMotion } from './use-prefers-reduced-motion'
import { useLang } from './use-lang'

const COPY = {
  id: {
    eyebrow: 'Tentang',
    title: 'Sedikit tentang saya.',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    body2: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    hint: 'Klik foto untuk membalik',
    frontAlt: 'Foto Ryan Eka Faizal',
    backAlt: 'Foto lain Ryan Eka Faizal',
  },
  en: {
    eyebrow: 'About',
    title: 'A bit about me.',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    body2: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    hint: 'Click photo to flip',
    frontAlt: 'Photo of Ryan Eka Faizal',
    backAlt: 'Another photo of Ryan Eka Faizal',
  },
} as const

export function AboutSection() {
  const [flipped, setFlipped] = useState(false)
  const reduce = usePrefersReducedMotion()
  const lang = useLang()
  const t = COPY[lang]

  return (
    <section id="tentang" className="about-section" aria-label={t.eyebrow}>
      <div className="about-container">
        <div className="about-grid">
          <div className="about-photo-col">
            <button
              type="button"
              className="about-flip"
              onClick={() => setFlipped((v) => !v)}
              aria-pressed={flipped}
              aria-label={t.hint}
            >
              <div className={`about-flip-inner${flipped ? ' is-flipped' : ''}${reduce ? ' no-motion' : ''}`}>
                <div className="about-face about-front">
                  <Image src={frontPhoto} alt={t.frontAlt} fill sizes="(max-width: 1023px) 280px, 340px" className="about-img" />
                </div>
                <div className="about-face about-back">
                  <Image src={backPhoto} alt={t.backAlt} fill sizes="(max-width: 1023px) 280px, 340px" className="about-img" />
                </div>
              </div>
            </button>
            <p className="about-hint">{t.hint}</p>
          </div>

          <div className="about-copy">
            <p className="about-eyebrow">{t.eyebrow}</p>
            <h2 className="about-title">{t.title}</h2>
            <p className="about-text">{t.body}</p>
            <p className="about-text">{t.body2}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
