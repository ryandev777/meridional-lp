import { motion } from 'motion/react'
import { useRef } from 'react'
import { features } from '@/models/feature.model'
import { rooms } from '@/models/room.model'
import { useInViewport } from '@/controllers/useInViewport'
import RoomImage from '@/components/ui/RoomImage/RoomImage'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import styles from './ValueProposition.module.css'

const brilhante = rooms.find((r) => r.id === 'brilhante')!
const highlights = features.slice(0, 4)
const pad = (n: number) => String(n).padStart(2, '0')

export default function ValueProposition() {
  const photoRef = useRef<HTMLDivElement>(null)
  const photoActive = useInViewport(photoRef)

  return (
    <section id="diferenciais" className={styles.section} aria-labelledby="diferenciais-title">
      <div ref={photoRef} className={styles.photo} data-running={photoActive} aria-hidden="true">
        <RoomImage room={brilhante} className={styles.photoImg} sizes="(max-width: 899px) 100vw, 46vw" />
        <span className={styles.fade} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <SectionLabel tone="dark">Por que o Meridional</SectionLabel>
          <h2 id="diferenciais-title" className={styles.title}>
            Mais que uma sala. <em>Uma equipe</em> no seu evento.
          </h2>
          <p className={styles.text}>
            Conforto, estrutura e organização mudam a forma como os participantes vivem o seu treinamento. Escolher o
            lugar certo é uma decisão que pesa no resultado.
          </p>

          <ol className={styles.list}>
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              >
                <span className={styles.num}>{pad(i + 1)}</span>
                <Icon size={22} strokeWidth={1.7} className={styles.icon} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
