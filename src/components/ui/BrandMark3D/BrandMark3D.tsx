import { motion } from 'motion/react'
import { useRef, type RefObject } from 'react'
import { useInViewport } from '@/controllers/useInViewport'
import { usePointerTilt } from '@/controllers/usePointerTilt'
import BrandStar from '@/components/ui/BrandStar/BrandStar'
import styles from './BrandMark3D.module.css'

/** Camadas da "extrusão" atrás da estrela, da mais funda para a da frente */
const DEPTH_LAYERS = 9

interface BrandMark3DProps {
  /** Área que captura o mouse para o tilt (normalmente a seção inteira) */
  areaRef: RefObject<HTMLElement | null>
  className?: string
}

/**
 * Estrela do Meridional em "3D" só com CSS: camadas em translateZ, anéis ao fundo,
 * um brilho girando no núcleo e tilt seguindo o mouse.
 */
export default function BrandMark3D({ areaRef, className }: BrandMark3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInViewport(ref)
  const { rotateX, rotateY } = usePointerTilt(areaRef, 16)

  return (
    <div ref={ref} className={`${styles.stage} ${className ?? ''}`} data-running={active} aria-hidden="true">
      <motion.div className={styles.scene} style={{ rotateX, rotateY }}>
        <span className={`${styles.ring} ${styles.ringOuter}`} />
        <span className={`${styles.ring} ${styles.ringDashed}`} />
        <span className={styles.halo} />

        {Array.from({ length: DEPTH_LAYERS }, (_, i) => (
          <BrandStar
            key={i}
            className={styles.layer}
            size="100%"
            style={{
              transform: `translateZ(${(i - DEPTH_LAYERS) * 3}px)`,
              opacity: 0.25 + (i / DEPTH_LAYERS) * 0.6,
            }}
          />
        ))}
        <BrandStar className={styles.front} size="100%" />

        <span className={styles.core}>
          <span className={styles.shine} />
        </span>
      </motion.div>
    </div>
  )
}
