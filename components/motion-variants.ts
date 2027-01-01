import { useEffect, useMemo, type RefObject } from 'react'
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

const sharedDirection = { current: 'down' as ScrollDirection }
let sharedLastY = 0
let sharedSubscribers = 0

function onSharedScroll() {
  const y = window.scrollY
  if (y === sharedLastY) return
  sharedDirection.current = y > sharedLastY ? 'down' : 'up'
  sharedLastY = y
}

export function useScrollDirection(): RefObject<ScrollDirection> {
  useEffect(() => {
    if (sharedSubscribers === 0) {
      sharedLastY = window.scrollY
      window.addEventListener('scroll', onSharedScroll, { passive: true })
    }
    sharedSubscribers += 1
    return () => {
      sharedSubscribers -= 1
      if (sharedSubscribers === 0) {
        window.removeEventListener('scroll', onSharedScroll)
      }
    }
  }, [])
  return sharedDirection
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
