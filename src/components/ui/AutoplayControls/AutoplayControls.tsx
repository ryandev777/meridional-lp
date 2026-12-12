import { motion, type MotionValue } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import styles from './AutoplayControls.module.css'

interface AutoplayControlsProps {
  /** Nome de cada item (vira o rótulo acessível das barras) */
  labels: string[]
  index: number
  progress: MotionValue<number>
  paused: boolean
  onToggle: () => void
  onSelect?: (i: number) => void
  /** O que está girando, para o botão de pausa: "salas", "sinais"… */
  subject: string
  tone?: 'light' | 'dark'
  className?: string
}

/** Barras de progresso (uma por item) + botão de pausar/retomar. */
export default function AutoplayControls({
  labels,
  index,
  progress,
  paused,
  onToggle,
  onSelect,
  subject,
  tone = 'dark',
  className,
}: AutoplayControlsProps) {
  return (
    <div className={`${styles.controls} ${styles[tone]} ${className ?? ''}`}>
      <button
        type="button"
        className={styles.toggle}
        onClick={onToggle}
        aria-label={paused ? `Retomar troca automática de ${subject}` : `Pausar troca automática de ${subject}`}
      >
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      </button>

      <div className={styles.bars}>
        {labels.map((label, i) => {
          const fill =
            i === index ? (
              <motion.span className={styles.fill} style={{ scaleX: progress }} />
            ) : (
              <span className={styles.fill} style={{ transform: `scaleX(${i < index ? 1 : 0})` }} />
            )
          return onSelect ? (
            <button
              key={label}
              type="button"
              className={styles.bar}
              onClick={() => onSelect(i)}
              aria-label={`Mostrar ${label}`}
              aria-current={i === index ? 'true' : undefined}
            >
              <span className={styles.track}>{fill}</span>
            </button>
          ) : (
            <span key={label} className={styles.bar} aria-hidden="true">
              <span className={styles.track}>{fill}</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}
