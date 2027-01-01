import { useEffect, useMemo, useRef, type RefObject } from 'react'
import type { TargetAndTransition, Variants } from 'motion/react'

export const VIEWPORT = { once: false, amount: 0.2 } as const

export const STATIC_VARIANTS: Variants = {
  hidden: { opacity: 1, scale: 1, x: 0 },
  visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0 } },
  exit: { opacity: 1, scale: 1, x: 0, transition: { duration: 0 } },
}

export const STATIC_STAGGER_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { duration: 0 } },
  exit: { transition: { duration: 0 } },
}

export function zoomVariants(scale = 0.8, duration = 0.6): Variants {
  return {
    hidden: { opacity: 0, scale },
    visible: { opacity: 1, scale: 1, transition: { duration, ease: 'easeOut' } },
  }
}

export function slideVariants(x = -60, duration = 0.6): Variants {
  return {
    hidden: { opacity: 0, x },
    visible: { opacity: 1, x: 0, transition: { duration, ease: 'easeOut' } },
  }
}

export function staggerVariants(staggerChildren = 0.15): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren } },
    exit: { transition: { staggerChildren } },
  }
}

export type ScrollDirection = 'up' | 'down'

export function useScrollDirection(): RefObject<ScrollDirection> {
  const direction = useRef<ScrollDirection>('down')
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y === last) return
      direction.current = y > last ? 'down' : 'up'
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return direction
}

const NO_MOTION: TargetAndTransition = {
  opacity: 1,
  scale: 1,
  x: 0,
  y: 0,
  transition: { duration: 0, staggerChildren: 0 },
}

type VariantDef = Variants[string]

function resolve(view: VariantDef | undefined, custom?: unknown): TargetAndTransition | undefined {
  if (!view) return undefined
  if (typeof view === 'function') {
    return (view as (custom: unknown, current: unknown, velocity: unknown) => TargetAndTransition)(custom, {}, {})
  }
  if (typeof view === 'string') return undefined
  return view as TargetAndTransition
}

export function directionalVariants(
  base: Variants,
  direction: RefObject<ScrollDirection>,
  alwaysAnimate?: (custom?: unknown) => boolean,
): Variants {
  const active = (custom?: unknown) => alwaysAnimate?.(custom) || direction.current === 'down'
  return {
    hidden: (custom?: unknown) => (active(custom) ? resolve(base.hidden, custom) ?? {} : NO_MOTION),
    visible: (custom?: unknown) => (active(custom) ? resolve(base.visible, custom) ?? {} : NO_MOTION),
    exit: (custom?: unknown) => (active(custom) ? resolve(base.exit, custom) ?? {} : NO_MOTION),
  } as Variants
}

export function useDirectionalVariants(
  base: Variants,
  direction: RefObject<ScrollDirection>,
  reduce: boolean,
  alwaysAnimate?: (custom?: unknown) => boolean,
): Variants {
  return useMemo(
    () => (reduce ? STATIC_VARIANTS : directionalVariants(base, direction, alwaysAnimate)),
    [base, direction, reduce, alwaysAnimate],
  )
}
