import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, type RefObject } from 'react'

/**
 * Inclina um objeto seguindo o ponteiro dentro de `areaRef`.
 * Volta ao centro ao sair; desligado para quem pediu menos movimento e em telas de toque.
 */
export function usePointerTilt<T extends HTMLElement>(areaRef: RefObject<T | null>, maxDeg = 14) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 120, damping: 18, mass: 0.6 }
  const rotateY = useSpring(px, spring)
  const rotateX = useSpring(py, spring)

  useEffect(() => {
    const el = areaRef.current
    if (!el || reduce || !window.matchMedia('(pointer: fine)').matches) return

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      px.set(nx * maxDeg * 2)
      py.set(-ny * maxDeg * 2)
    }
    const onLeave = () => {
      px.set(0)
      py.set(0)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [areaRef, reduce, maxDeg, px, py])

  return { rotateX, rotateY }
}
