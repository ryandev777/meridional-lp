import { useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useState, type RefObject } from 'react'

/**
 * Scroll horizontal "pinado": a seção é alta (count × 100vh) e um filho `position: sticky`
 * fica preso na tela enquanto `x` move a trilha de painéis da direita para a esquerda.
 */
export function useHorizontalPin(sectionRef: RefObject<HTMLElement | null>, count: number) {
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  // a trilha tem count × 100% da largura: anda (count-1)/count dela
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `${(-(count - 1) / count) * 100}%`])
  const [index, setIndex] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(count - 1, Math.max(0, Math.round(v * (count - 1))))
    setIndex((prev) => (prev === i ? prev : i))
  })

  return { x, progress: scrollYProgress, index }
}
