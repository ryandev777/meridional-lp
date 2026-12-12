import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Pause, Play, Sparkles } from 'lucide-react'
import { challenges } from '@/models/challenge.model'
import { rooms } from '@/models/room.model'
import { useAutoplay } from '@/controllers/useAutoplay'
import { requestRoom } from '@/controllers/roomRequest'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import styles from './Challenges.module.css'

const pad = (n: number) => String(n).padStart(2, '0')
const ease = [0.22, 1, 0.36, 1] as const

export default function Challenges() {
  const { ref, index, setIndex, progress, paused, togglePaused, running, handlers } = useAutoplay<HTMLDivElement>({
    count: challenges.length,
    duration: 7000,
  })
  const active = challenges[index]
  const room = rooms.find((r) => r.id === active.solution.room)!

  return (
    <section id="desafios" className={styles.section} aria-labelledby="desafios-title">
      <div className="container">
        <SectionLabel>Sinais de que está na hora</SectionLabel>
        <h2 id="desafios-title" className={styles.title}>
          Seu evento cresceu.
          <br />
          <em>A sala da empresa, não.</em>
        </h2>

        <div ref={ref} className={styles.grid} {...handlers}>
          <div className={styles.listCol}>
            <ul className={styles.list}>
              {challenges.map((c, i) => {
                const isActive = i === index
                const Icon = c.icon
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={`${styles.item} ${isActive ? styles.itemActive : ''}`}
                      onClick={() => setIndex(i)}
                      aria-pressed={isActive}
                      aria-controls="desafios-painel"
                    >
                      <span className={styles.itemIcon}>
                        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className={styles.itemBody}>
                        <span className={styles.itemKicker}>Sinal {pad(i + 1)}</span>
                        <span className={styles.itemTitle}>{c.title}</span>
                        <span className={styles.itemText}>{c.description}</span>
                      </span>
                      <ArrowRight className={styles.itemArrow} size={20} aria-hidden="true" />
                      {isActive && (
                        <span className={styles.itemProgress} aria-hidden="true">
                          <motion.span style={{ scaleX: progress }} />
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>

            <button
              type="button"
              className={styles.pause}
              onClick={togglePaused}
              aria-label={paused ? 'Retomar troca automática dos sinais' : 'Pausar troca automática dos sinais'}
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              {paused ? 'Retomar' : 'Pausar'}
            </button>
          </div>

          <div
            id="desafios-painel"
            className={styles.panel}
            aria-live={running ? 'off' : 'polite'}
            data-running={running}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className={styles.panelInner}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.4, ease }}
              >
                <span className={styles.badge}>
                  <Sparkles size={14} aria-hidden="true" />
                  Como o Meridional resolve
                </span>
                <h3 className={styles.panelTitle}>{active.solution.title}</h3>
                <p className={styles.panelText}>{active.solution.text}</p>

                <ol className={styles.flow}>
                  {active.solution.steps.map((step, i) => (
                    <motion.li
                      key={step}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease, delay: 0.15 + i * 0.15 }}
                    >
                      <span className={styles.flowNum}>{i + 1}</span>
                      <span>{step}</span>
                      {i < 2 && (
                        <span className={styles.flowArrow} aria-hidden="true">
                          <ArrowRight size={16} />
                        </span>
                      )}
                    </motion.li>
                  ))}
                </ol>

                <div className={styles.recommend} style={{ ['--gem' as string]: room.gem }}>
                  <span className={styles.recommendLabel}>Sala recomendada</span>
                  <button type="button" className={styles.recommendRoom} onClick={() => requestRoom(room.id)}>
                    <span className={styles.gem} aria-hidden="true" />
                    {room.name} · até {room.capacity} pessoas
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
