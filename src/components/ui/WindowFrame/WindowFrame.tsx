import type { ReactNode } from 'react'
import styles from './WindowFrame.module.css'

interface WindowFrameProps {
  /** Texto que aparece no lugar da URL */
  title: string
  children: ReactNode
  className?: string
}

/** Moldura de "janela": barra com 3 bolinhas e um título no lugar da URL. */
export default function WindowFrame({ title, children, className }: WindowFrameProps) {
  return (
    <div className={`${styles.frame} ${className ?? ''}`}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>{title}</span>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  )
}
