'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { LuCheck, LuCopy, LuMail, LuMapPin, LuPhone, LuSend } from 'react-icons/lu'
import { SiGithub, SiInstagram, SiTiktok } from 'react-icons/si'
import type { IconType } from 'react-icons'
import { useLang } from '@/app/use-lang'
import { usePrefersReducedMotion } from '@/app/use-prefers-reduced-motion'
import { VIEWPORT, slideVariants, staggerVariants, useDirectionalVariants, useScrollDirection, zoomVariants } from './motion-variants'
import type { ApiContactInfo, ApiSocialLink } from '@/lib/api'
import './ContactSection.css'

const DEFAULT_EMAIL = 'ryanekafaisal@gmail.com'
const DEFAULT_PHONE = '[ISI NOMOR]'
const DEFAULT_ADDRESS = '[ISI KOTA], Indonesia'

const SOCIAL_ICONS: Record<string, IconType> = { github: SiGithub, instagram: SiInstagram, tiktok: SiTiktok }
const DEFAULT_SOCIALS = [
  { id: 'github', Icon: SiGithub, href: '#' },
  { id: 'instagram', Icon: SiInstagram, href: '#' },
  { id: 'tiktok', Icon: SiTiktok, href: '#' },
]

const COPY = {
  id: {
    eyebrow: 'Contact',
    title: 'Mari terhubung.',
    subtitle: 'Punya pertanyaan, kolaborasi, atau sekadar ingin menyapa? Silakan hubungi saya.',
    formTitle: 'Kirim pesan',
    nameLabel: 'Nama Lengkap',
    namePlaceholder: 'Nama Anda',
    emailLabel: 'Alamat Email',
    emailPlaceholder: 'nama@email.com',
    subjectLabel: 'Subjek',
    subjectPlaceholder: 'Topik pesan Anda',
    messageLabel: 'Pesan',
    messagePlaceholder: 'Tulis pesan Anda di sini...',
    send: 'Kirim Pesan',
    sending: 'Mengirim...',
    success: 'Pesan berhasil dikirim. Terima kasih!',
    error: 'Pesan gagal dikirim. Coba lagi nanti.',
    required: 'Wajib diisi.',
    invalidEmail: 'Format email tidak valid.',
    infoTitle: 'Informasi Kontak',
    emailInfoLabel: 'Email',
    phoneLabel: 'Telepon',
    addressLabel: 'Alamat',
    copy: 'Salin email',
    copied: 'Tersalin',
    socialTitle: 'Social Media',
    socials: {
      github: 'GitHub',
      instagram: 'Instagram',
      tiktok: 'TikTok',
    },
  },
  en: {
    eyebrow: 'Contact',
    title: "Let's connect.",
    subtitle: 'Have a question, a collaboration in mind, or just want to say hello? Reach out anytime.',
    formTitle: 'Send a message',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@email.com',
    subjectLabel: 'Subject',
    subjectPlaceholder: 'What is this about?',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message here...',
    send: 'Send Message',
    sending: 'Sending...',
    success: 'Message sent successfully. Thank you!',
    error: 'Failed to send message. Please try again later.',
    required: 'This field is required.',
    invalidEmail: 'Invalid email format.',
    infoTitle: 'Contact Information',
    emailInfoLabel: 'Email',
    phoneLabel: 'Phone',
    addressLabel: 'Address',
    copy: 'Copy email',
    copied: 'Copied',
    socialTitle: 'Social Media',
    socials: {
      github: 'GitHub',
      instagram: 'Instagram',
      tiktok: 'TikTok',
    },
  },
} as const

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const INITIAL_FORM: FormState = { name: '', email: '', subject: '', message: '' }

const HEADER_VARIANTS = zoomVariants(0.9, 0.6)
const RIGHT_VARIANTS = staggerVariants(0.12)
const CARD_VARIANTS = slideVariants(40, 0.55)

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

type Props = { contactInfo?: ApiContactInfo | null; socialLinks?: ApiSocialLink[] }
export function ContactSection({ contactInfo, socialLinks = [] }: Props) {
  const lang = useLang()
  const reduce = usePrefersReducedMotion()
  const direction = useScrollDirection()
  const t = COPY[lang]
  const EMAIL = contactInfo?.email || DEFAULT_EMAIL
  const PHONE = contactInfo?.whatsapp || DEFAULT_PHONE
  const ADDRESS = contactInfo?.note ? '' : DEFAULT_ADDRESS
  const socials = (socialLinks.length ? socialLinks : []).map((s) => {
    const key = (s.icon || s.platform || '').toLowerCase()
    const Icon = key.includes('github') ? SiGithub : key.includes('instagram') ? SiInstagram : key.includes('tiktok') ? SiTiktok : SiGithub
    const label = key.includes('github') ? t.socials.github : key.includes('instagram') ? t.socials.instagram : key.includes('tiktok') ? t.socials.tiktok : s.platform
    return { id: String(s.id), Icon, href: s.url || '#', label }
  })
  const socialItems = socials.length ? socials : DEFAULT_SOCIALS.map(s => ({
    ...s,
    id: s.id,
    label: s.id === 'github' ? t.socials.github : s.id === 'instagram' ? t.socials.instagram : t.socials.tiktok,
  }))

  const headerVariants = useDirectionalVariants(HEADER_VARIANTS, direction, reduce)
  const rightVariants = useDirectionalVariants(RIGHT_VARIANTS, direction, reduce)
  const cardVariants = useDirectionalVariants(CARD_VARIANTS, direction, reduce)

  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const validate = () => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = t.required
    if (!form.email.trim()) next.email = t.required
    else if (!isEmail(form.email.trim())) next.email = t.invalidEmail
    if (!form.subject.trim()) next.subject = t.required
    if (!form.message.trim()) next.message = t.required
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    if (!validate()) return

    setStatus('sending')
    try {
      const base = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '')
      const res = await fetch(`${base}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      })
      const data = (await res.json().catch(() => null)) as { message?: string } | null
      if (!res.ok) throw new Error(data?.message || 'submit failed')
      setStatus('success')
      setForm(INITIAL_FORM)
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="kontak" className="c-section" aria-labelledby="contact-title">
      <div className="c-container">
        <motion.header
          className="c-header"
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <motion.div variants={headerVariants}>
            <p className="c-eyebrow">{t.eyebrow}</p>
            <h2 id="contact-title" className="c-title">{t.title}</h2>
            <p className="c-subtitle">{t.subtitle}</p>
          </motion.div>
        </motion.header>

        <div className="c-grid">
          <motion.div
            className="c-form-card"
            initial={reduce ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT}
            variants={cardVariants}
          >
            <h3 className="c-card-title">{t.formTitle}</h3>
            <form className="c-form" onSubmit={handleSubmit} noValidate>
              <div className="c-field">
                <label className="c-label" htmlFor="contact-name">{t.nameLabel}</label>
                <input
                  id="contact-name"
                  className={`c-input${errors.name ? ' is-error' : ''}`}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder={t.namePlaceholder}
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && <p id="contact-name-error" className="c-error" role="status">{errors.name}</p>}
              </div>

              <div className="c-field">
                <label className="c-label" htmlFor="contact-email">{t.emailLabel}</label>
                <input
                  id="contact-email"
                  className={`c-input${errors.email ? ' is-error' : ''}`}
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder={t.emailPlaceholder}
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && <p id="contact-email-error" className="c-error" role="status">{errors.email}</p>}
              </div>

              <div className="c-field">
                <label className="c-label" htmlFor="contact-subject">{t.subjectLabel}</label>
                <input
                  id="contact-subject"
                  className={`c-input${errors.subject ? ' is-error' : ''}`}
                  type="text"
                  name="subject"
                  placeholder={t.subjectPlaceholder}
                  value={form.subject}
                  onChange={(e) => setField('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && <p id="contact-subject-error" className="c-error" role="status">{errors.subject}</p>}
              </div>

              <div className="c-field">
                <label className="c-label" htmlFor="contact-message">{t.messageLabel}</label>
                <textarea
                  id="contact-message"
                  className={`c-input c-textarea${errors.message ? ' is-error' : ''}`}
                  name="message"
                  rows={5}
                  placeholder={t.messagePlaceholder}
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && <p id="contact-message-error" className="c-error" role="status">{errors.message}</p>}
              </div>

              <button type="submit" className="c-submit" disabled={status === 'sending'}>
                <LuSend aria-hidden="true" />
                <span>{status === 'sending' ? t.sending : t.send}</span>
              </button>

              <p className="c-status" role="status" aria-live="polite">
                {status === 'success' && <span className="c-status-success">{t.success}</span>}
                {status === 'error' && <span className="c-status-error">{t.error}</span>}
              </p>
            </form>
          </motion.div>

          <motion.div
            className="c-right"
            initial={reduce ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT}
            variants={rightVariants}
          >
            <motion.div className="c-info-card" variants={cardVariants}>
              <h3 className="c-card-title">{t.infoTitle}</h3>
              <ul className="c-info-list">
                <li className="c-info-item">
                  <span className="c-info-icon"><LuMail aria-hidden="true" /></span>
                  <div className="c-info-body">
                    <span className="c-info-label">{t.emailInfoLabel}</span>
                    <div className="c-info-value-row">
                      <a className="c-info-value c-info-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                      <button type="button" className="c-copy-inline" onClick={handleCopy} aria-label={t.copy} title={t.copy}>
                        {copied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
                        <span className="sr-only">{copied ? t.copied : t.copy}</span>
                      </button>
                    </div>
                  </div>
                </li>
                <li className="c-info-item">
                  <span className="c-info-icon"><LuPhone aria-hidden="true" /></span>
                  <div className="c-info-body">
                    <span className="c-info-label">{t.phoneLabel}</span>
                    <span className="c-info-value">{contactInfo?.whatsapp || DEFAULT_PHONE}</span>
                  </div>
                </li>
                <li className="c-info-item">
                  <span className="c-info-icon"><LuMapPin aria-hidden="true" /></span>
                  <div className="c-info-body">
                    <span className="c-info-label">{t.addressLabel}</span>
                    <span className="c-info-value">{DEFAULT_ADDRESS}</span>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div className="c-social-card" variants={cardVariants}>
              <h3 className="c-card-title">{t.socialTitle}</h3>
              <ul className="c-social-list">
                {socialItems.map(({ id, Icon, href, label }) => (
                  <li key={id}>
                    <a className="c-social-link" href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                      <span className="c-social-icon"><Icon aria-hidden="true" /></span>
                      <span className="c-social-name">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
