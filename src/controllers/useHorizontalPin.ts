import { useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useState, type RefObject } from 'react'

/** Parte de cada trecho em que o painel fica parado e inteiro na tela */
export const PIN_HOLD = 0.7

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/**
 * Converte o progresso do scroll (0–1) na posição da trilha (0 a count-1, em painéis).
 * O progresso é dividido em `count` trechos iguais: no meio de cada um o painel fica parado
 * (PIN_HOLD do trecho) e a troca acontece só na emenda entre dois trechos.
 */
export function pinPosition(v: number, count: number, hold = PIN_HOLD): number {
  if (count < 2) return 0
  const half = (1 - hold) / 2 // margem de troca de cada lado do trecho
  const seg = Math.min(Math.max(v, 0), 1) * count
  const i = Math.min(count - 1, Math.floor(seg))
  const local = seg - i
  if (local > 1 - half && i < count - 1) return i + easeInOut((local - (1 - half)) / (2 * half))
  if (local < half && i > 0) return i - 1 + easeInOut((local + half) / (2 * half))
  return i
}

/** Progresso do scroll em que o painel `i` está no meio da sua pausa */
export const pinProgressFor = (i: number, count: number) => (i + 0.5) / count

/**
 * Scroll horizontal "pinado" com pausa por painel: a seção é alta e um filho `position: sticky`
 * fica preso na tela enquanto `x` move a trilha. `position` é a posição contínua em painéis.
 */
export function useHorizontalPin(sectionRef: RefObject<HTMLElement | null>, count: number) {
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const position = useTransform(scrollYProgress, (v) => pinPosition(v, count))
  // a trilha tem count × 100% da largura: cada painel é 1/count dela
  const x = useTransform(position, (p) => `${(-p / count) * 100}%`)
  const [index, setIndex] = useState(0)

  useMotionValueEvent(position, 'change', (p) => {
    const i = Math.round(p)
    setIndex((prev) => (prev === i ? prev : i))
  })

  return { x, position, progress: scrollYProgress, index }
}
