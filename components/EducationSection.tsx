'use client'

import { motion } from 'motion/react'
import { EducationTimeline, type EducationItem } from './EducationTimeline'
import { useLang } from '@/app/use-lang'
import { usePrefersReducedMotion } from '@/app/use-prefers-reduced-motion'
import { VIEWPORT, useDirectionalVariants, useScrollDirection, zoomVariants } from './motion-variants'
import './EducationSection.css'

const HEADER_VARIANTS = zoomVariants(0.8, 0.6)

const COPY = {
  id: {
    label: 'EDUCATION',
    title: 'Rekam Jejak Pendidikan',
    subtitle: 'Perjalanan akademik & dasar teknis.',
  },
  en: {
    label: 'EDUCATION',
    title: 'Education Journey',
    subtitle: 'Academic journey & technical foundations.',
  },
} as const

export function EducationSection({ educations }: { educations?: EducationItem[] }) {
  const lang = useLang()
  const reduce = usePrefersReducedMotion()
  const direction = useScrollDirection()
  const headerVariants = useDirectionalVariants(HEADER_VARIANTS, direction, reduce)
  const t = COPY[lang]

  return (
    <section id="pendidikan" className="edu-section">
      <div className="edu-container">
        <motion.header
          id="pendidikan-header"
          className="edu-header"
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <motion.div variants={headerVariants}>
            <p className="edu-label">{t.label}</p>
            <h2 className="edu-title">{t.title}</h2>
            <p className="edu-subtitle">{t.subtitle}</p>
          </motion.div>
        </motion.header>

        <EducationTimeline educations={educations} />
      </div>
    </section>
  )
}
