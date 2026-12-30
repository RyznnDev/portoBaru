'use client'

import { motion } from 'motion/react'
import { usePrefersReducedMotion } from './use-prefers-reduced-motion'

type TermLine = { cmd: string; out: string }

const LINES: TermLine[] = [
  { cmd: 'cat pendidikan.txt', out: 'S1 Informatika' },
  { cmd: 'ls ~/tools', out: 'nmap · burp · sqlmap' },
  { cmd: './status.sh', out: 'open_to_work: true' },
]

export function TerminalCard() {
  const reduce = usePrefersReducedMotion()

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
          <div className="terminal-block" key={line.cmd}>
            <p className="terminal-line terminal-cmd">
              <span className="terminal-prompt">$ </span>
              {line.cmd}
            </p>
            <p className="terminal-line terminal-out">{line.out}</p>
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
