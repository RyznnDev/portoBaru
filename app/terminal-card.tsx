'use client'

import { motion } from 'motion/react'
import { usePrefersReducedMotion } from './use-prefers-reduced-motion'
import { useLang, type Localized } from './use-lang'

type TermLine = { cmd: Localized; out: Localized }

const LINES: TermLine[] = [
  {
    cmd: { id: 'cat pendidikan.txt', en: 'cat education.txt' },
    out: { id: 'S1 Informatika', en: 'B.Sc. Informatics' },
  },
  {
    cmd: { id: 'ls ~/tools', en: 'ls ~/tools' },
    out: { id: 'nmap · burp · sqlmap', en: 'nmap · burp · sqlmap' },
  },
  {
    cmd: { id: './status.sh', en: './status.sh' },
    out: { id: 'open_to_work: true', en: 'open_to_work: true' },
  },
]

export function TerminalCard() {
  const reduce = usePrefersReducedMotion()
  const lang = useLang()

  return (
    <div className="terminal-card" aria-label="~/profile">
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true">
          <span className="terminal-dot dot-r" />
          <span className="terminal-dot dot-y" />
          <span className="terminal-dot dot-g" />
        </span>
        <span className="terminal-title">~/profile</span>
        <span className="terminal-dots-spacer" aria-hidden="true" />
      </div>
      <div className="terminal-body">
        {LINES.map((line) => (
          <div className="terminal-block" key={line.cmd.id}>
            <p className="terminal-line terminal-cmd">
              <span className="terminal-prompt">$ </span>
              {line.cmd[lang]}
            </p>
            <p className="terminal-line terminal-out">{line.out[lang]}</p>
          </div>
        ))}
        <p className="terminal-line terminal-cmd" aria-hidden="true">
          <span className="terminal-prompt">$ </span>
          <motion.span
            className="terminal-cursor"
            animate={reduce ? { opacity: 1 } : { opacity: [1, 0, 1] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          />
        </p>
      </div>
    </div>
  )
}
