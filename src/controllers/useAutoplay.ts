import { useMotionValue } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react'
import { useInViewport } from './useInViewport'
import { REDUCED_MOTION_QUERY } from './useMediaQuery'

interface AutoplayOptions {
  count: number
  /** Tempo de cada item, em ms */
  duration?: number
}

/**
 * Rotação automática entre `count` itens.
 * - Para no hover, no foco por teclado, fora da tela e com a aba oculta.
 * - Começa pausada para quem pediu menos movimento no sistema.
 * - `progress` (0→1) é um MotionValue: as barras animam sem re-renderizar a seção.
 */
export function useAutoplay<T extends HTMLElement = HTMLElement>({ count, duration = 6000 }: AutoplayOptions) {
  const ref = useRef<T>(null)
  const visible = useInViewport(ref, '-15% 0px')
  const [index, setIndexState] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY).matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const progress = useMotionValue(0)

  const running = !paused && !hovered && !focused && visible && count > 1

  useEffect(() => {
    if (!running) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / duration
      last = now
      if (next >= 1) {
        progress.set(0)
        setIndexState((i) => (i + 1) % count)
      } else {
        progress.set(next)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running, duration, count, progress])

  const setIndex = useCallback(
    (i: number) => {
      progress.set(0)
      setIndexState(((i % count) + count) % count)
    },
    [count, progress],
  )

  const togglePaused = useCallback(() => setPaused((p) => !p), [])

  /** Espalhe no container: pausa no hover e no foco por teclado */
  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.target.matches(':focus-visible')) setFocused(true)
    },
    onBlur: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
    },
  }

  return { ref, index, setIndex, progress, paused, togglePaused, running, handlers }
}
