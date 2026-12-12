import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import type { BookingStep } from '@/models/booking.model'
import styles from './BookingSteps.module.css'

interface BookingStepsProps {
  steps: BookingStep[]
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Etapas ligadas por uma linha que se desenha com a rolagem.
 * Cada card aparece quando a linha passa por ele.
 */
export default function BookingSteps({ steps }: BookingStepsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 85%'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className={styles.wrap}>
      <span className={styles.track} aria-hidden="true">
        <motion.span className={styles.line} style={reduce ? undefined : { ['--draw' as string]: line }} />
      </span>
      <ol className={styles.steps}>
      {steps.map((step, i) => (
        <Step
          key={step.title}
          step={step}
          index={i}
          // a linha cruza a largura toda: chega ao número do card i perto de i/n
          threshold={(i + 0.1) / steps.length}
          progress={line}
          reduce={!!reduce}
        />
      ))}
      </ol>
    </div>
  )
}

interface StepProps {
  step: BookingStep
  index: number
  threshold: number
  progress: MotionValue<number>
  reduce: boolean
}

function Step({ step, index, threshold, progress, reduce }: StepProps) {
  const start = Math.max(0, threshold - 0.12)
  const opacity = useTransform(progress, [start, threshold], [0, 1])
  const y = useTransform(progress, [start, threshold], [24, 0])
  const dot = useTransform(progress, [threshold - 0.02, threshold], [0, 1])
  const numColor = useTransform(dot, [0, 0.6], ['#0d1420', '#ffffff'])

  return (
    <motion.li className={styles.step} style={reduce ? undefined : { opacity, y }}>
      <span className={styles.num}>
        <motion.span className={styles.numFill} style={reduce ? { scale: 1 } : { scale: dot }} aria-hidden="true" />
        <motion.span className={styles.numText} style={{ color: reduce ? '#ffffff' : numColor }}>
          {pad(index + 1)}
        </motion.span>
      </span>
      <p className={styles.kicker}>Etapa {pad(index + 1)}</p>
      <h4 className={styles.title}>{step.title}</h4>
      <p className={styles.text}>{step.text}</p>
    </motion.li>
  )
}
