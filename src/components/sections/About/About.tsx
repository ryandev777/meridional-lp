import { motion, useScroll, useTransform } from 'motion/react'
import { MapPin } from 'lucide-react'
import { useRef } from 'react'
import { company, stats } from '@/models/company.model'
import { aboutPillars } from '@/models/feature.model'
import { bookingSteps } from '@/models/booking.model'
import { rooms } from '@/models/room.model'
import BookingSteps from '@/components/ui/BookingSteps/BookingSteps'
import CountUp from '@/components/ui/CountUp/CountUp'
import RoomImage from '@/components/ui/RoomImage/RoomImage'
import RotatingSeal from '@/components/ui/RotatingSeal/RotatingSeal'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import styles from './About.module.css'

const diamante = rooms.find((r) => r.id === 'diamante')!
const safira = rooms.find((r) => r.id === 'safira')!

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])
  const frontY = useTransform(scrollYProgress, [0, 1], ['16%', '-12%'])
  const sealY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])

  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-title">
      <div className={`container ${styles.grid}`}>
        <div ref={ref} className={styles.media}>
          <motion.div className={styles.back} style={{ y: backY }}>
            <RoomImage room={diamante} sizes="(max-width: 899px) 90vw, 40vw" />
          </motion.div>
          <motion.div className={styles.front} style={{ y: frontY }}>
            <RoomImage room={safira} sizes="(max-width: 899px) 60vw, 25vw" />
          </motion.div>
          <motion.div className={styles.seal} style={{ y: sealY }}>
            <RotatingSeal />
          </motion.div>
        </div>

        <div className={styles.copy}>
          <SectionLabel>Sobre o Meridional</SectionLabel>
          <h2 id="sobre-title" className={styles.title}>
            Um espaço pensado para o <em>sucesso</em> do seu evento
          </h2>
          <p className={styles.text}>
            O ambiente influencia o foco, a participação e o aproveitamento dos conteúdos. Por isso as nossas salas
            são climatizadas, confortáveis e se adaptam a diferentes formatos de eventos empresariais.
          </p>
          <p className={styles.text}>
            Há mais de 25 anos o Meridional recebe equipes de empresas de Fortaleza para treinamentos, palestras,
            workshops e convenções, com uma equipe especializada apoiando cada etapa.
          </p>

          <p className={styles.signature}>
            <span className={styles.signatureIcon}>
              <MapPin size={18} aria-hidden="true" />
            </span>
            {company.signature}
          </p>

          <ul className={styles.pillars}>
            {aboutPillars.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container">
        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.booking}>
          <div className={styles.bookingHead}>
            <SectionLabel>Passo a passo</SectionLabel>
            <h3 className={styles.bookingTitle}>
              Como funciona a <em>reserva</em>
            </h3>
          </div>
          <BookingSteps steps={bookingSteps} />
        </div>
      </div>
    </section>
  )
}
