'use client'

import { useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'

const MAX_TILT_DEG = 9
const RETURN_DURATION_MS = 700
const FOLLOW_DURATION_MS = 120

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change', onStoreChange)
  return () => media.removeEventListener('change', onStoreChange)
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getServerReducedMotionSnapshot() {
  return false
}

export type TiltCardProps = {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export function TiltCard({ children, className = '', maxTilt = MAX_TILT_DEG }: TiltCardProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  )
  const rootRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!reducedMotion) return
    const tilt = tiltRef.current
    if (tilt) {
      tilt.style.transition = 'none'
      tilt.style.transform = 'rotateX(0deg) rotateY(0deg)'
    }
  }, [reducedMotion])

  const resetTilt = useCallback(() => {
    const tilt = tiltRef.current
    if (!tilt) return
    tilt.style.transition = reducedMotion ? 'none' : `transform ${RETURN_DURATION_MS}ms ease-out`
    tilt.style.transform = 'rotateX(0deg) rotateY(0deg)'
  }, [reducedMotion])

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const root = rootRef.current
    const tilt = tiltRef.current
    if (!root || !tilt) return
    const rect = root.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    const rotateY = x * 2 * maxTilt
    const rotateX = -y * 2 * maxTilt
    tilt.style.transition = `transform ${FOLLOW_DURATION_MS}ms ease-out`
    tilt.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
  }

  return (
    <div
      ref={rootRef}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={{ perspective: '1200px' }}
    >
      <div
        ref={tiltRef}
        style={{
          transformStyle: 'preserve-3d',
          transition: reducedMotion ? 'none' : `transform ${RETURN_DURATION_MS}ms ease-out`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  )
}
