import { AnimatePresence, motion } from 'motion/react'
import { Users } from 'lucide-react'
import { useCallback, useRef } from 'react'
import { rooms, type Room } from '@/models/room.model'
import { useAutoplay } from '@/controllers/useAutoplay'
import { MOBILE_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from '@/controllers/useMediaQuery'
import { useScrollSnapSync } from '@/controllers/useScrollSnapSync'
import { useRoomRequests } from '@/controllers/roomRequest'
import { roomProposalMessage, whatsappLink } from '@/services/whatsapp.service'
import AutoplayControls from '@/components/ui/AutoplayControls/AutoplayControls'
import Button from '@/components/ui/Button/Button'
import RoomFinderCompact from '@/components/ui/RoomFinderCompact/RoomFinderCompact'
import RoomImage from '@/components/ui/RoomImage/RoomImage'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import WindowFrame from '@/components/ui/WindowFrame/WindowFrame'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import styles from './RoomShowcase.module.css'

const pad = (n: number) => String(n).padStart(2, '0')
const labels = rooms.map((r) => r.name)

export default function RoomShowcase() {
  const { ref, index, setIndex, progress, paused, togglePaused, running, handlers } = useAutoplay<HTMLDivElement>({
    count: rooms.length,
    duration: 6000,
  })
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const listRef = useRef<HTMLUListElement>(null)
  useScrollSnapSync(listRef, index, setIndex, isMobile)

  const room = rooms[index]

  const showRoom = useCallback(
    (r: Room) => {
      setIndex(rooms.indexOf(r))
      ref.current?.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth',
      })
    },
    [setIndex, ref],
  )

  // chips de outras seções (ex.: tipos de evento) abrem a sala aqui
  useRoomRequests(
    useCallback(
      (id) => {
        const r = rooms.find((x) => x.id === id)
        if (r) showRoom(r)
      },
      [showRoom],
    ),
  )

  return (
    <section id="salas" className={styles.section} aria-labelledby="salas-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <SectionLabel tone="dark">Nossas salas</SectionLabel>
            <h2 id="salas-title" className={styles.title}>
              Uma sala para cada <em>tamanho</em> de evento
            </h2>
          </div>
          <p className={styles.intro}>
            São oito salas com nomes de pedras preciosas, de 25 a 350 lugares em formato auditório. Passe pelas
            fotos ou deixe a galeria correr sozinha.
          </p>
        </div>

        <div ref={ref} className={styles.showcase} {...handlers}>
          <ul ref={listRef} className={styles.gallery} aria-label="Galeria das salas">
            {rooms.map((r, i) => {
              const active = i === index
              return (
                <li
                  key={r.id}
                  className={`${styles.item} ${active ? styles.active : ''}`}
                  style={{ ['--gem' as string]: r.gem }}
                >
                  <WindowFrame title={`meridional · ${r.name}`} className={styles.frame}>
                    <RoomImage room={r} className={styles.photo} sizes="(max-width: 899px) 90vw, 66vw" />
                    <span className={styles.shade} aria-hidden="true" />
                    <span className={styles.vertical} aria-hidden="true">
                      {r.name.replace('Sala ', '')}
                    </span>
                    <span className={styles.caption} aria-hidden="true">
                      <strong>{r.name}</strong>
                      <span>
                        <Users size={15} /> até {r.capacity} pessoas
                      </span>
                    </span>
                  </WindowFrame>
                  <button
                    type="button"
                    className={styles.hit}
                    onClick={() => setIndex(i)}
                    aria-label={`Mostrar ${r.name}, até ${r.capacity} pessoas`}
                    aria-pressed={active}
                  />
                </li>
              )
            })}
          </ul>

          <AutoplayControls
            className={styles.controls}
            labels={labels}
            index={index}
            progress={progress}
            paused={paused}
            onToggle={togglePaused}
            onSelect={setIndex}
            subject="salas"
          />

          {/* Fica mudo enquanto gira sozinho; anuncia quando o visitante controla */}
          <div className={styles.info} aria-live={running ? 'off' : 'polite'}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={room.id}
                className={styles.infoInner}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div>
                  <p className={styles.counter}>
                    {pad(index + 1)} / {pad(rooms.length)} · {room.name}
                  </p>
                  <p className={styles.desc}>{room.description}</p>
                  <p className={styles.cap}>
                    <Users size={16} aria-hidden="true" />
                    Até {room.capacity} pessoas em auditório · {room.bestFor}
                  </p>
                </div>
                <Button href={whatsappLink(roomProposalMessage(room))} size="lg" icon={<WhatsAppIcon size={18} />}>
                  Pedir proposta da {room.name}
                </Button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className={styles.finder}>
          <RoomFinderCompact onShowRoom={showRoom} />
        </div>
      </div>
    </section>
  )
}
