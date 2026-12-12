import { AnimatePresence, motion } from 'motion/react'
import { Users } from 'lucide-react'
import { rooms } from '@/models/room.model'
import { guestsToPosition, useRoomFinder } from '@/controllers/useRoomFinder'
import { whatsappLink } from '@/services/whatsapp.service'
import Button from '@/components/ui/Button/Button'
import RoomImage from '@/components/ui/RoomImage/RoomImage'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import styles from './RoomFinder.module.css'

const ease = [0.22, 1, 0.36, 1] as const

export default function RoomFinder() {
  const { guests, room, alternatives, position, setFromSlider, selectRoom } = useRoomFinder(80)

  const proposalMessage = `Olá! Vim pelo site e gostaria de uma proposta para a ${room.name} (até ${room.capacity} pessoas). Meu evento terá cerca de ${guests} convidados.`

  return (
    <section id="salas" className={styles.section} aria-labelledby="salas-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="salas-title" className={styles.title}>
            Uma sala para cada tamanho de evento
          </h2>
          <p className={styles.intro}>
            São oito salas com nomes de pedras preciosas, de 25 a 350 lugares em formato auditório. Diga
            quantas pessoas você espera e mostramos a que se encaixa melhor.
          </p>
        </div>

        {/* Controle de público */}
        <div className={styles.control}>
          <div className={styles.readout}>
            <label htmlFor="guests" className={styles.readoutLabel}>
              Quantas pessoas no seu evento?
            </label>
            <p className={styles.readoutValue} aria-live="polite">
              <span>{guests}</span> pessoas
            </p>
          </div>

          <div className={styles.slider} style={{ ['--pos' as string]: position }}>
            <input
              id="guests"
              type="range"
              min={0}
              max={1000}
              step={1}
              value={Math.round(position * 1000)}
              onChange={(e) => setFromSlider(Number(e.target.value) / 1000)}
              aria-valuetext={`${guests} pessoas — ${room.name}`}
            />
            <div className={styles.ruler}>
              {rooms.map((r) => {
                const active = r.id === room.id
                const fits = r.capacity >= guests
                return (
                  <button
                    key={r.id}
                    type="button"
                    className={`${styles.mark} ${active ? styles.markActive : ''} ${fits ? '' : styles.markOut}`}
                    style={{ left: `${guestsToPosition(r.capacity) * 100}%`, ['--gem' as string]: r.gem }}
                    onClick={() => selectRoom(r)}
                    aria-label={`${r.name}, até ${r.capacity} pessoas`}
                    aria-pressed={active}
                  >
                    <span className={styles.gem} />
                    <span className={styles.markLabel}>{r.capacity}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Sala recomendada */}
        <div className={styles.stage}>
          <div className={styles.photo}>
            <AnimatePresence initial={false}>
              <motion.div
                key={room.id}
                className={styles.photoLayer}
                initial={{ clipPath: 'inset(0 0 0 100%)' }}
                animate={{ clipPath: 'inset(0 0 0 0%)' }}
                exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.35 } }}
                transition={{ duration: 0.7, ease }}
              >
                <RoomImage room={room} />
              </motion.div>
            </AnimatePresence>
            <span className={styles.capacityTag}>
              <Users size={16} aria-hidden="true" /> até {room.capacity} pessoas
            </span>
          </div>

          <motion.div
            key={room.id}
            className={styles.detail}
            style={{ ['--gem' as string]: room.gem }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <p className={styles.fit}>
              <span className={styles.gemLg} aria-hidden="true" />
              Recomendada para {guests} pessoas
            </p>
            <h3 className={styles.roomName}>{room.name}</h3>
            <p className={styles.roomDesc}>{room.description}</p>

            <dl className={styles.specs}>
              <div>
                <dt>Capacidade</dt>
                <dd>Até {room.capacity} pessoas em auditório</dd>
              </div>
              <div>
                <dt>Indicada para</dt>
                <dd>{room.bestFor}</dd>
              </div>
            </dl>

            {alternatives.length > 0 && (
              <p className={styles.alts}>
                Também comporta seu público:{' '}
                {alternatives.map((a, i) => (
                  <span key={a.id}>
                    <button type="button" onClick={() => selectRoom(a)}>
                      {a.name}
                    </button>
                    {i < alternatives.length - 1 ? ' ou ' : ''}
                  </span>
                ))}
              </p>
            )}

            <Button href={whatsappLink(proposalMessage)} size="lg" icon={<WhatsAppIcon size={18} />}>
              Pedir proposta da {room.name}
            </Button>
          </motion.div>
        </div>

        {/* Índice de todas as salas */}
        <div className={styles.index}>
          <h3 className={styles.indexTitle}>Todas as salas</h3>
          <ul>
            {rooms.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  className={r.id === room.id ? styles.rowActive : ''}
                  onClick={() => {
                    selectRoom(r)
                    document.getElementById('salas-title')?.scrollIntoView({ block: 'start' })
                  }}
                  style={{ ['--gem' as string]: r.gem }}
                >
                  <span className={styles.gem} aria-hidden="true" />
                  <span className={styles.rowName}>{r.name}</span>
                  <span className={styles.rowFor}>{r.bestFor}</span>
                  <span className={styles.rowCap}>{r.capacity}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
