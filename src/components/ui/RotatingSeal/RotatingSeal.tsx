import { useId, useRef } from 'react'
import { useInViewport } from '@/controllers/useInViewport'
import BrandStar from '@/components/ui/BrandStar/BrandStar'
import styles from './RotatingSeal.module.css'

interface RotatingSealProps {
  text?: string
  className?: string
}

/** Selo circular com texto girando devagar (SVG textPath) e a estrela no centro. */
export default function RotatingSeal({
  text = 'MERIDIONAL • CONVENÇÕES CENTER • ',
  className,
}: RotatingSealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInViewport(ref)
  const pathId = useId()
  // circunferência do círculo de r=38 → o texto fecha a volta certinho
  const circumference = 2 * Math.PI * 38

  return (
    <div ref={ref} className={`${styles.seal} ${className ?? ''}`} data-running={active} aria-hidden="true">
      <svg viewBox="0 0 100 100" className={styles.ring}>
        <defs>
          <path id={pathId} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className={styles.text}>
          <textPath href={`#${pathId}`} textLength={circumference} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className={styles.center}>
        <BrandStar size="100%" strokeWidth={14} />
      </span>
    </div>
  )
}
