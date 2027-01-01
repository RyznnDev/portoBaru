'use client'

import { useEffect, useRef } from 'react'

type RGB = { r: number; g: number; b: number }

const DARK = {
  bg: '#050508',
  dot: { r: 228, g: 228, b: 231 } as RGB,
  glow: 'rgba(139, 92, 246, 0.22)',
  dotAlpha: 0.2,
}
const LIGHT = {
  bg: '#f7f6fb',
  dot: { r: 24, g: 24, b: 27 } as RGB,
  glow: 'rgba(168, 85, 247, 0.18)',
  dotAlpha: 0.14,
}

function readTheme(): 'dark' | 'light' {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function DotWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let theme = readTheme()
    let pal = theme === 'light' ? LIGHT : DARK

    let w = 0
    let h = 0
    let dpr = 1

    const resize = () => {
      const parent = canvas.parentElement
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect()
      w = Math.max(1, Math.floor(rect.width))
      h = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const nw = Math.max(1, Math.floor(w * dpr))
      const nh = Math.max(1, Math.floor(h * dpr))
      if (canvas.width !== nw || canvas.height !== nh) {
        canvas.width = nw
        canvas.height = nh
      }
    }

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = pal.bg
      ctx.fillRect(0, 0, w, h)

      // soft purple radial glow top-right
      const gx = w * 0.78
      const gy = h * 0.28
      const gr = Math.max(w, h) * 0.55
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr)
      grad.addColorStop(0, pal.glow)
      grad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      const spacing = w < 640 ? 26 : w < 1024 ? 22 : 18
      const cols = Math.ceil(w / spacing) + 2
      const rows = Math.ceil(h / spacing) + 2
      const xOff = (w - (cols - 1) * spacing) / 2
      const yOff = (h - (rows - 1) * spacing) / 2

      for (let row = 0; row < rows; row++) {
        const py = row / Math.max(1, rows - 1)
        const baseR = 0.45 + py * 1.05
        const alpha = pal.dotAlpha
        const amp = 6 + py * 10
        const yBase = yOff + row * spacing

        for (let col = 0; col < cols; col++) {
          const px = col / Math.max(1, cols - 1)
          const xBase = xOff + col * spacing
          const wave =
            Math.sin(px * Math.PI * 2.2 + row * 0.35) * amp +
            Math.sin(px * Math.PI * 3.6 + row * 0.18) * amp * 0.45 +
            Math.cos(py * Math.PI * 2.0 + col * 0.12) * amp * 0.25
          const x = xBase + Math.sin(row * 0.25) * 1.5
          const y = yBase + wave

          ctx.beginPath()
          ctx.arc(x, y, baseR, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${pal.dot.r},${pal.dot.g},${pal.dot.b},${alpha})`
          ctx.fill()
        }
      }
    }

    const render = () => {
      resize()
      draw()
    }

    const ro = new ResizeObserver(() => render())
    ro.observe(canvas.parentElement || canvas)

    const mo = new MutationObserver(() => {
      const next = readTheme()
      if (next === theme) return
      theme = next
      pal = theme === 'light' ? LIGHT : DARK
      render()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    render()

    return () => {
      ro.disconnect()
      mo.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="dot-wave-canvas" aria-hidden="true" />
}
