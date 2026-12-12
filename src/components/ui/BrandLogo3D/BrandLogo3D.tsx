import { motion } from 'motion/react'
import { useRef, type RefObject } from 'react'
import { useInViewport } from '@/controllers/useInViewport'
import { usePointerTilt } from '@/controllers/usePointerTilt'
import styles from './BrandLogo3D.module.css'

/** Camadas de "extrusão" atrás de cada peça (quanto mais, mais grossa) */
const SYMBOL_DEPTH = 12
const WORD_DEPTH = 7
const ease = [0.22, 1, 0.36, 1] as const

interface BrandLogo3DProps {
  /** Área que captura o mouse para o tilt (normalmente a seção inteira) */
  areaRef: RefObject<HTMLElement | null>
  /** Atraso da entrada, em segundos */
  delay?: number
}

/**
 * Logo oficial (símbolo + MERIDIONAL CENTER) em 3D só com CSS:
 * símbolo e nome em planos diferentes, cada um com espessura em camadas,
 * balanço lento, giro periódico do símbolo, brilho passando no nome e tilt seguindo o mouse.
 */
export default function BrandLogo3D({ areaRef, delay = 0 }: BrandLogo3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInViewport(ref)
  const { rotateX, rotateY } = usePointerTilt(areaRef, 14)

  return (
    <div ref={ref} className={styles.stage} data-running={active} role="img" aria-label="Meridional Center">
      <motion.div className={styles.scene} style={{ rotateX, rotateY }}>
        <div className={styles.sway}>
          <span className={styles.shadow} />

          {/* Símbolo: entra girando de longe e gira de tempos em tempos */}
          <motion.div
            className={styles.symbolPos}
            initial={{ opacity: 0, rotateY: -140, z: -260 }}
            animate={{ opacity: 1, rotateY: 0, z: 70 }}
            transition={{ duration: 1.4, ease, delay }}
          >
            <div className={styles.symbolSpin}>
              {Array.from({ length: SYMBOL_DEPTH }, (_, i) => (
                <span
                  key={i}
                  className={`${styles.layer} ${styles.symbolLayer}`}
                  style={{ transform: `translateZ(${(i - SYMBOL_DEPTH) * 2.2}px)`, opacity: 0.35 + (i / SYMBOL_DEPTH) * 0.65 }}
                />
              ))}
              <img className={styles.front} src="/imgs/logo-symbol.png" alt="" draggable={false} />
            </div>
          </motion.div>

          {/* Nome: sobe e encaixa num plano mais atrás */}
          <motion.div
            className={styles.wordPos}
            initial={{ opacity: 0, y: 40, z: -120 }}
            animate={{ opacity: 1, y: 0, z: 20 }}
            transition={{ duration: 1.1, ease, delay: delay + 0.45 }}
          >
            {Array.from({ length: WORD_DEPTH }, (_, i) => (
              <span
                key={i}
                className={`${styles.layer} ${styles.wordLayer}`}
                style={{ transform: `translateZ(${(i - WORD_DEPTH) * 1.8}px)`, opacity: 0.3 + (i / WORD_DEPTH) * 0.7 }}
              />
            ))}
            <img className={styles.front} src="/imgs/logo-wordmark.png" alt="" draggable={false} />
            <span className={styles.shine} />
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
