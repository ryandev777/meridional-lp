import { useEffect, useRef, type RefObject } from 'react'
import { REDUCED_MOTION_QUERY } from './useMediaQuery'

export interface TiltTarget {
  /** rotação no eixo X, em radianos (ponteiro embaixo → positivo) */
  x: number
  /** rotação no eixo Y, em radianos (ponteiro à direita → positivo) */
  y: number
}

/**
 * Inclinação alvo seguindo o ponteiro dentro de `areaRef` (máx. `maxDeg` em cada eixo).
 * Devolve um ref mutável — quem anima (ex.: useFrame do three) faz o amortecimento.
 * Volta a zero ao sair; desligado em telas de toque e para quem pediu menos movimento.
 */
export function usePointerTilt<T extends HTMLElement>(areaRef: RefObject<T | null>, maxDeg = 15) {
  const target = useRef<TiltTarget>({ x: 0, y: 0 })

  useEffect(() => {
    const el = areaRef.current
    if (!el) return
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches || !window.matchMedia('(pointer: fine)').matches) return

    const max = (maxDeg * Math.PI) / 180
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2
      target.current = { x: ny * max, y: nx * max }
    }
    const onLeave = () => {
      target.current = { x: 0, y: 0 }
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [areaRef, maxDeg])

  return target
}
