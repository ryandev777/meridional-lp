import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { SeatingLayout } from '@/models/eventFormat.model'
import styles from './SeatingDiagram.module.css'

const SEATS = 32
const SEAT = 12
type Point = [number, number]

/* ---------- Geometria das montagens (centro de cada cadeira, viewBox 400×300) ---------- */

/** Duas colunas de 4 com corredor no meio */
function rowsWithAisle(rows: number[], gap: number, leftStart: number, rightStart: number): Point[] {
  return rows.flatMap((y) => [0, 1, 2, 3].flatMap((c) => [[leftStart + c * gap, y] as Point, [rightStart + c * gap, y] as Point]))
}

const layouts: Record<SeatingLayout, Point[]> = {
  escolar: rowsWithAisle([92, 142, 192, 242], 30, 70, 240),
  auditorio: rowsWithAisle([110, 145, 180, 215], 26, 92, 230),
  // leque: fileiras mais longas para fora (5 + 7 + 9 + 11 = 32), espaçamento parecido no arco
  palco: (
    [
      [108, 5],
      [138, 7],
      [168, 9],
      [198, 11],
    ] as const
  ).flatMap(([r, count]) =>
    Array.from({ length: count }, (_, i) => {
      const a = ((35 + (i * 110) / (count - 1)) * Math.PI) / 180
      return [200 + r * Math.cos(a), 34 + r * Math.sin(a)] as Point
    }),
  ),
  workshop: [
    [120, 110],
    [280, 110],
    [120, 220],
    [280, 220],
  ].flatMap(([cx, cy]) => [
    [cx - 22, cy - 32],
    [cx, cy - 32],
    [cx + 22, cy - 32],
    [cx - 22, cy + 32],
    [cx, cy + 32],
    [cx + 22, cy + 32],
    [cx - 46, cy],
    [cx + 46, cy],
  ] as Point[]),
  u: [
    ...Array.from({ length: 10 }, (_, i) => [62, 84 + i * 18] as Point),
    ...Array.from({ length: 10 }, (_, i) => [338, 84 + i * 18] as Point),
    ...Array.from({ length: 12 }, (_, i) => [90 + i * 20, 276] as Point),
  ],
}

/** Cadeiras empilhadas na parede direita, antes da montagem */
const stacked: Point[] = Array.from({ length: SEATS }, (_, i) => [360 + (i % 2) * 14, 48 + Math.floor(i / 2) * 15])

/* ---------- Móveis de cada montagem ---------- */

const screen = <rect x={130} y={26} width={140} height={5} rx={2} className={styles.accent} />

const furniture: Record<SeatingLayout, ReactNode> = {
  escolar: (
    <>
      {screen}
      {[92, 142, 192, 242].flatMap((y) => [
        <rect key={`l${y}`} x={56} y={y - 18} width={118} height={6} rx={2} className={styles.table} />,
        <rect key={`r${y}`} x={226} y={y - 18} width={118} height={6} rx={2} className={styles.table} />,
      ])}
    </>
  ),
  auditorio: (
    <>
      {screen}
      <rect x={186} y={52} width={28} height={16} rx={3} className={styles.table} />
    </>
  ),
  palco: (
    <>
      <path d="M90 22 H310 V58 Q200 84 90 58 Z" className={styles.stage} />
      <rect x={150} y={26} width={100} height={4} rx={2} className={styles.accent} />
    </>
  ),
  workshop: (
    <>
      {screen}
      {[
        [120, 110],
        [280, 110],
        [120, 220],
        [280, 220],
      ].map(([cx, cy]) => (
        <rect key={`${cx}-${cy}`} x={cx - 34} y={cy - 18} width={68} height={36} rx={6} className={styles.table} />
      ))}
    </>
  ),
  u: (
    <>
      {screen}
      <path d="M76 72 H90 V254 H310 V72 H324 V268 H76 Z" className={styles.table} />
    </>
  ),
}

interface SeatingDiagramProps {
  layout: SeatingLayout
  /** Quando ativo, as cadeiras saem da pilha e se organizam na montagem */
  active: boolean
  label: string
}

export default function SeatingDiagram({ layout, active, label }: SeatingDiagramProps) {
  const target = active ? layouts[layout] : stacked

  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="img" aria-label={label}>
      <rect x={10} y={10} width={380} height={280} rx={12} className={styles.room} />

      <motion.g initial={false} animate={{ opacity: active ? 1 : 0 }} transition={{ duration: 0.5, delay: active ? 0.2 : 0 }}>
        {furniture[layout]}
      </motion.g>

      {target.map(([cx, cy], i) => (
        <motion.rect
          key={i}
          width={SEAT}
          height={SEAT}
          rx={3}
          className={styles.seat}
          initial={false}
          animate={{ x: cx - SEAT / 2, y: cy - SEAT / 2 }}
          transition={{ type: 'spring', stiffness: 140, damping: 18, delay: active ? 0.15 + i * 0.018 : 0 }}
        />
      ))}
    </svg>
  )
}
