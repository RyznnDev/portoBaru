'use client'

import { motion } from 'motion/react'
import { SiGithub, SiInstagram, SiTiktok } from 'react-icons/si'
import { LuArrowUp } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { useLang } from '@/app/use-lang'
import { usePrefersReducedMotion } from '@/app/use-prefers-reduced-motion'
import { VIEWPORT, staggerVariants, useDirectionalVariants, useScrollDirection, zoomVariants, slideVariants } from './motion-variants'
import type { ApiContactInfo, ApiProfile, ApiSocialLink } from '@/lib/api'
import './Footer.css'

const DEFAULT_EMAIL = 'ryanekafaisal@gmail.com'
const DEFAULT_SOCIALS: { id: string; label: string; href: string; Icon: IconType }[] = [
  { id: 'github', label: 'GitHub', href: '#', Icon: SiGithub },
  { id: 'instagram', label: 'Instagram', href: '#', Icon: SiInstagram },
  { id: 'tiktok', label: 'TikTok', href: '#', Icon: SiTiktok },
]

const COPY = {
  id: {
    ctaTitle: 'Mari berkolaborasi.',
    ctaDesc: 'Terbuka untuk peluang magang dan kerja.',
    ctaButton: 'Hubungi saya',
    profileRole: 'Penetration Tester',
    profileBio: 'Mahasiswa Informatika yang mendalami Cyber Security.',
    menuTitle: 'Menu',
    menu: [
      { label: 'Beranda', href: '#beranda' },
      { label: 'About', href: '#tentang' },
      { label: 'Education', href: '#pendidikan' },
      { label: 'Contact', href: '#kontak' },
    ],
    collectionTitle: 'Koleksi',
    collection: [
      { label: 'Certificate', folder: 'certificate' as const },
      { label: 'Project', folder: 'project' as const },
      { label: 'Favorit', folder: 'favorit' as const },
    ],
    contactTitle: 'Kontak',
    location: 'Indonesia',
    backToTop: 'Kembali ke atas',
    copyright: 'Hak cipta',
  },
  en: {
    ctaTitle: "Let's collaborate.",
    ctaDesc: 'Open to internship and job opportunities.',
    ctaButton: 'Contact me',
    profileRole: 'Penetration Tester',
    profileBio: 'Informatics student focused on Cyber Security.',
    menuTitle: 'Menu',
    menu: [
      { label: 'Home', href: '#beranda' },
      { label: 'About', href: '#tentang' },
      { label: 'Education', href: '#pendidikan' },
      { label: 'Contact', href: '#kontak' },
    ],
    collectionTitle: 'Collection',
    collection: [
      { label: 'Certificate', folder: 'certificate' as const },
      { label: 'Project', folder: 'project' as const },
      { label: 'Favorite', folder: 'favorit' as const },
    ],
    contactTitle: 'Contact',
    location: 'Indonesia',
    backToTop: 'Back to top',
    copyright: 'Copyright',
  },
} as const

const CARD_VARIANTS = zoomVariants(0.94, 0.6)
const GRID_VARIANTS = staggerVariants(0.1)
const ITEM_VARIANTS = slideVariants(0, 0.45)

type Props = { profile?: ApiProfile | null; contactInfo?: ApiContactInfo | null; socialLinks?: ApiSocialLink[] }
export function Footer({ profile, contactInfo, socialLinks = [] }: Props) {
  const lang = useLang()
  const reduce = usePrefersReducedMotion()
  const direction = useScrollDirection()
  const t = COPY[lang]
  const year = 2026
  const email = contactInfo?.email || DEFAULT_EMAIL
  const brand = profile?.brand_name || 'Ryan Eka Faizal'
  const role = (lang === 'en' ? profile?.headline_role_en : profile?.headline_role) || t.profileRole
  const bio = (lang === 'en' ? profile?.about_text_en : profile?.about_text) || t.profileBio
  const socials = (socialLinks.length ? socialLinks : []).map((s) => {
    const key = (s.icon || s.platform || '').toLowerCase()
    const Icon = key.includes('github') ? SiGithub : key.includes('instagram') ? SiInstagram : key.includes('tiktok') ? SiTiktok : SiGithub
    return { id: String(s.id), label: s.platform, href: s.url || '#', Icon }
  })
  const socialItems = socials.length ? socials : DEFAULT_SOCIALS

  const cardVariants = useDirectionalVariants(CARD_VARIANTS, direction, reduce)
  const gridVariants = useDirectionalVariants(GRID_VARIANTS, direction, reduce)
  const itemVariants = useDirectionalVariants(ITEM_VARIANTS, direction, reduce)

  const openFolder = (folder: 'certificate' | 'project' | 'favorit') => {
    window.dispatchEvent(new CustomEvent('open-gallery-folder', { detail: folder }))
  }

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="f-section" aria-label="Footer">
      <div className="f-container">
        <motion.div
          className="f-cta"
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT}
          variants={cardVariants}
        >
          <div className="f-cta-inner">
            <div>
              <h2 className="f-cta-title">{t.ctaTitle}</h2>
              <p className="f-cta-desc">{t.ctaDesc}</p>
            </div>
            <a className="f-cta-btn" href="#kontak">{t.ctaButton}</a>
          </div>
        </motion.div>

        <motion.div
          className="f-grid"
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT}
          variants={gridVariants}
        >
          <motion.div className="f-col" variants={itemVariants}>
            <p className="f-brand">{brand}</p>
            <p className="f-role">{role}</p>
            <p className="f-bio">{bio}</p>
          </motion.div>

          <motion.div className="f-col" variants={itemVariants}>
            <h3 className="f-col-title">{t.menuTitle}</h3>
            <ul className="f-list">
              {t.menu.map((item) => (
                <li key={item.href}>
                  <a className="f-link" href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="f-col" variants={itemVariants}>
            <h3 className="f-col-title">{t.collectionTitle}</h3>
            <ul className="f-list">
              {t.collection.map((item) => (
                <li key={item.folder}>
                  <button type="button" className="f-link f-link-btn" onClick={() => openFolder(item.folder)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="f-col" variants={itemVariants}>
            <h3 className="f-col-title">{t.contactTitle}</h3>
            <ul className="f-list">
              <li>
                <a className="f-link f-link-email" href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <span className="f-text">{t.location}</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="f-bottom">
          <div className="f-divider" aria-hidden="true" />
          <div className="f-bottom-inner">
            <div className="f-socials">
              {socialItems.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  className="f-social"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="f-copy">
              <span aria-hidden="true">&copy; </span>
              {year} {brand}. {t.copyright}.
            </p>
            <button type="button" className="f-top" onClick={scrollTop}>
              <span>{t.backToTop}</span>
              <LuArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
