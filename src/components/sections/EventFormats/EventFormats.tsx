import { motion, useInView, useTransform, type MotionValue } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { useRef } from 'react'
import { eventFormats, type EventFormat } from '@/models/eventFormat.model'
import { rooms } from '@/models/room.model'
import { pinProgressFor, useHorizontalPin } from '@/controllers/useHorizontalPin'
import { MOBILE_QUERY, useMediaQuery } from '@/controllers/useMediaQuery'
import { requestRoom } from '@/controllers/roomRequest'
import SeatingDiagram from '@/components/ui/SeatingDiagram/SeatingDiagram'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import styles from './EventFormats.module.css'

const pad = (n: number) => String(n).padStart(2, '0')
const total = eventFormats.length

export default function EventFormats() {
  const ref = useRef<HTMLElement>(null)
  const pinned = !useMediaQuery(MOBILE_QUERY)
  const { x, position, index } = useHorizontalPin(ref, total)
  // a barra anda junto com a trilha: para nas pausas e chega a 100% no último painel
  const bar = useTransform(position, [0, total - 1], [0, 1])

  /** Foco por teclado num painel fora da tela: rola a página até ele ficar visível */
  const revealPanel = (i: number) => {
    const el = ref.current
    if (!pinned || !el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = el.offsetHeight - window.innerHeight
    // vai para o meio da pausa do painel, onde ele está parado e inteiro
    window.scrollTo({ top: top + travel * pinProgressFor(i, total), behavior: 'instant' })
  }

  return (
    <section
      id="eventos"
      ref={ref}
      className={`${styles.section} ${pinned ? styles.pinned : ''}`}
      style={{ ['--n' as string]: total }}
      aria-labelledby="eventos-title"
    >
      <div className={styles.sticky}>
        <div className={`container ${styles.head}`}>
          <SectionLabel tone="dark">Tipos de evento</SectionLabel>
          <h2 id="eventos-title" className={styles.title}>
            Uma montagem de sala para cada <em>formato</em>
          </h2>
        </div>

        <motion.div className={styles.track} style={pinned ? { x } : undefined}>
          {eventFormats.map((f, i) => (
            <FormatPanel
              key={f.id}
              format={f}
              index={i}
              pinnedActive={pinned ? index === i : undefined}
              position={position}
              pinned={pinned}
              onFocus={() => revealPanel(i)}
            />
          ))}
        </motion.div>

        {pinned && (
          <div className={styles.indicator} aria-hidden="true">
            <span>Tipos de evento</span>
            <strong>
              {pad(index + 1)} / {pad(total)}
            </strong>
            <span className={styles.indicatorBar}>
              <motion.span style={{ scaleX: bar }} />
            </span>
          </div>
        )}
      </div>
    </section>
  )
}

interface FormatPanelProps {
  format: EventFormat
  index: number
  /** Ativo pelo scroll horizontal (desktop); no mobile, decide pela visibilidade */
  pinnedActive?: boolean
  /** posição contínua da trilha, em painéis (0 a total-1) */
  position: MotionValue<number>
  pinned: boolean
  onFocus: () => void
}

function FormatPanel({ format, index, pinnedActive, position, pinned, onFocus }: FormatPanelProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.45 })
  const active = pinnedActive ?? inView

  // a palavra gigante anda mais devagar que o painel (parallax) e também para na pausa
  const wordX = useTransform(position, [index - 1, index + 1], ['30%', '-30%'])
  const titleId = `formato-${format.id}`

  return (
    <article ref={ref} className={styles.panel} aria-labelledby={titleId} onFocus={onFocus}>
      <motion.span className={styles.word} style={pinned ? { x: wordX } : undefined} aria-hidden="true">
        {format.word}
      </motion.span>

      <div className={`container ${styles.panelGrid}`}>
        <div className={styles.illustration}>
          <SeatingDiagram
            layout={format.layout}
            active={active}
            label={`Ilustração de uma sala montada para ${format.label.toLowerCase()}`}
          />
        </div>

        <div className={styles.copy}>
          <p className={styles.kicker}>
            {pad(index + 1)} / {format.label}
          </p>
          <h3 id={titleId} className={styles.panelTitle}>
            {format.title.before} <em>{format.title.highlight}</em>
            {format.title.after ? ` ${format.title.after}` : ''}
          </h3>
          <p className={styles.text}>{format.text}</p>

          <ul className={styles.checklist}>
            {format.checklist.map((item) => (
              <li key={item}>
                <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className={styles.rooms}>
            <span className={styles.roomsLabel}>Salas indicadas</span>
            <div className={styles.chips}>
              {format.roomIds.map((id) => {
                const room = rooms.find((r) => r.id === id)!
                return (
                  <button
                    key={id}
                    type="button"
                    className={styles.chip}
                    style={{ ['--gem' as string]: room.gem }}
                    onClick={() => requestRoom(id)}
                  >
                    <span className={styles.gem} aria-hidden="true" />
                    {room.name}
                    <span className={styles.chipCap}>{room.capacity}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
