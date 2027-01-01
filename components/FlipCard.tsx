'use client'

import { useEffect, useState, type PointerEvent } from 'react'
import Image, { type StaticImageData } from 'next/image'
import aboutPhoto from '@/app/assets/about.png'
import heroPhoto from '@/app/assets/hero.png'
import './FlipCard.css'

const FACES: StaticImageData[] = [aboutPhoto, heroPhoto]
const MAX_TILT_DEG = 9

export function FlipCard() {
  const [flipped, setFlipped] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = setInterval(() => setFlipped((current) => !current), 2000)
    return () => clearInterval(timer)
  }, [reducedMotion])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -py * MAX_TILT_DEG * 2, y: px * MAX_TILT_DEG * 2 })
  }

  const handlePointerLeave = () => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      className="flip-card"
      aria-label="Foto Ryan Eka Faizal"
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        className={`flip-card-tilt${hovered ? ' is-hovered' : ''}`}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className={`flip-card-inner${flipped ? ' is-flipped' : ''}`}>
          {FACES.map((photo, index) => (
            <div
              key={photo.src + index}
              className={`flip-card-face${index === 1 ? ' flip-card-back' : ''}`}
            >
              <Image
                src={photo}
                alt={`Foto Ryan Eka Faizal ${index + 1}`}
                fill
                sizes="(max-width: 768px) 80vw, 320px"
                style={{ objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
