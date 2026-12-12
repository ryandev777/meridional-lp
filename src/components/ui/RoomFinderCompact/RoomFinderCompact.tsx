import { ArrowUpRight } from 'lucide-react'
import { useId } from 'react'
import { rooms, type Room } from '@/models/room.model'
import { guestsToPosition, useRoomFinder } from '@/controllers/useRoomFinder'
import styles from './RoomFinderCompact.module.css'

interface RoomFinderCompactProps {
  /** Chamado quando o visitante quer ver a sala recomendada na galeria */
  onShowRoom: (room: Room) => void
}

/** Buscador por capacidade: slider com a régua das salas e a recomendação ao lado. */
export default function RoomFinderCompact({ onShowRoom }: RoomFinderCompactProps) {
  const { guests, room, position, setFromSlider, selectRoom } = useRoomFinder(80)
  const id = useId()

  return (
    <div className={styles.finder}>
      <div className={styles.head}>
        <label htmlFor={id} className={styles.question}>
          Ainda não sabe qual? <strong>Diga quantas pessoas vêm.</strong>
        </label>
        <p className={styles.readout} aria-live="polite">
          <span className={styles.count}>{guests}</span> pessoas →{' '}
          <span className={styles.roomName} style={{ ['--gem' as string]: room.gem }}>
            {room.name}
          </span>
        </p>
      </div>

      <div className={styles.row}>
        <div className={styles.slider} style={{ ['--pos' as string]: position }}>
          <input
            id={id}
            type="range"
            min={0}
            max={1000}
            step={1}
            value={Math.round(position * 1000)}
            onChange={(e) => setFromSlider(Number(e.target.value) / 1000)}
            aria-valuetext={`${guests} pessoas — ${room.name}`}
          />
          <div className={styles.ruler}>
            {rooms.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`${styles.mark} ${r.id === room.id ? styles.markActive : ''}`}
                style={{ left: `${guestsToPosition(r.capacity) * 100}%`, ['--gem' as string]: r.gem }}
                onClick={() => selectRoom(r)}
                aria-label={`${r.name}, até ${r.capacity} pessoas`}
                aria-pressed={r.id === room.id}
              >
                <span className={styles.gem} />
                <span className={styles.markLabel}>{r.capacity}</span>
              </button>
            ))}
          </div>
        </div>

        <button type="button" className={styles.show} onClick={() => onShowRoom(room)}>
          Ver a {room.name}
          <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
