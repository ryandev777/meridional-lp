import type { ReactNode } from 'react'
import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  children: ReactNode
  /** Fundo onde a label aparece: muda o tom do vermelho para manter contraste */
  tone?: 'light' | 'dark'
  className?: string
}

/** Label pequena acima dos títulos: fio vermelho + texto em caixa alta. */
export default function SectionLabel({ children, tone = 'light', className }: SectionLabelProps) {
  return <p className={`${styles.label} ${styles[tone]} ${className ?? ''}`}>{children}</p>
}
