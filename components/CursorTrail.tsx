'use client'

import { useEffect, useRef } from 'react'

const TRAIL = 28
const HEAD_RADIUS = 6
const HEAD_RADIUS_HOVER = 9

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 769px)')
    if (!finePointer.matches || reduceMotion.matches || !desktop.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let active = false
    let hovering = false

    const points: { x: number; y: number }[] = []
    const target = { x: 0, y: 0 }
    const head = { x: 0, y: 0 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const isInteractive = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return false
      return !!el.closest('a, button, [role="button"], input, textarea, select, label, summary, .btn')
    }

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!active) {
        head.x = target.x
        head.y = target.y
        points.length = 0
        for (let i = 0; i < TRAIL; i++) points.push({ x: target.x, y: target.y })
        active = true
      }
      hovering = isInteractive(e.target)
    }

    const onOver = (e: MouseEvent) => {
      hovering = isInteractive(e.target)
    }

    const onLeave = () => {
      active = false
      hovering = false
      points.length = 0
      ctx.clearRect(0, 0, width, height)
    }

    const getAccent = () => (document.documentElement.dataset.theme === 'light' ? '#9333ea' : '#c084fc')
    const getAccentRgb = () => (document.documentElement.dataset.theme === 'light' ? '124, 58, 237' : '192, 132, 252')

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const accent = getAccent()
      const accentRgb = getAccentRgb()

      if (active) {
        head.x += (target.x - head.x) * 0.32
        head.y += (target.y - head.y) * 0.32

        points.push({ x: head.x, y: head.y })
        if (points.length > TRAIL) points.splice(0, points.length - TRAIL)

        if (points.length > 2) {
          const maxWidth = hovering ? 3.5 : 4.5
          ctx.lineCap = 'round'
          ctx.lineJoin = 'round'

          for (let i = 1; i < points.length - 1; i++) {
            const t = i / (points.length - 1)
            const p0 = points[i - 1]
            const p1 = points[i]
            const p2 = points[i + 1]
            const mx = (p0.x + p1.x) / 2
            const my = (p0.y + p1.y) / 2
            const nx = (p1.x + p2.x) / 2
            const ny = (p1.y + p2.y) / 2

            ctx.beginPath()
            ctx.moveTo(mx, my)
            ctx.quadraticCurveTo(p1.x, p1.y, nx, ny)
            ctx.strokeStyle = hovering
              ? `rgba(${accentRgb}, ${t * 0.85})`
              : `rgba(232, 224, 245, ${t * 0.85})`
            ctx.lineWidth = Math.max(0.4, t * maxWidth)
            ctx.stroke()
          }
        }

        if (points.length > 0) {
          const tip = points[points.length - 1]
          const r = hovering ? HEAD_RADIUS_HOVER : HEAD_RADIUS

          if (hovering) {
            ctx.beginPath()
            ctx.arc(tip.x, tip.y, r + 6, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${accentRgb}, 0.14)`
            ctx.fill()
          }

          ctx.beginPath()
          ctx.arc(tip.x, tip.y, r, 0, Math.PI * 2)
          ctx.fillStyle = hovering ? accent : '#ffffff'
          ctx.shadowColor = hovering ? `rgba(${accentRgb}, 0.9)` : 'rgba(216, 190, 255, 0.65)'
          ctx.shadowBlur = hovering ? 18 : 12
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      raf = window.requestAnimationFrame(draw)
    }

    resize()
    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('pointerleave', onLeave)
    document.addEventListener('mouseleave', onLeave)
    raf = window.requestAnimationFrame(draw)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="cursor-trail-canvas" aria-hidden="true" />
}
