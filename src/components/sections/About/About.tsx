import { motion, useScroll, useTransform } from 'motion/react'
import { Check } from 'lucide-react'
import { useRef } from 'react'
import { stats } from '@/models/company.model'
import { aboutHighlights } from '@/models/feature.model'
import { rooms } from '@/models/room.model'
import { whatsappLink } from '@/services/whatsapp.service'
import Button from '@/components/ui/Button/Button'
import CountUp from '@/components/ui/CountUp/CountUp'
import RoomImage from '@/components/ui/RoomImage/RoomImage'
import styles from './About.module.css'

const diamante = rooms.find((r) => r.id === 'diamante')!
const safira = rooms.find((r) => r.id === 'safira')!

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const frontY = useTransform(scrollYProgress, [0, 1], ['18%', '-14%'])

  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-title">
      <div className={`container ${styles.grid}`}>
        <div ref={ref} className={styles.media}>
          <motion.div className={styles.back} style={{ y: backY }}>
            <RoomImage room={diamante} />
          </motion.div>
          <motion.div className={styles.front} style={{ y: frontY }}>
            <RoomImage room={safira} />
          </motion.div>
        </div>

        <div className={styles.copy}>
          <h2 id="sobre-title" className={styles.title}>
            Um espaço pensado para o sucesso do seu evento corporativo
          </h2>
          <p className={styles.text}>
            O ambiente influencia o foco, a participação e o aproveitamento dos conteúdos. Há mais de 25 anos o
            Meridional recebe equipes de empresas de Fortaleza para treinamentos de todos os formatos.
          </p>

          <ul className={styles.checks}>
            {aboutHighlights.map((h) => (
              <li key={h}>
                <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <Button
            href={whatsappLink('Olá! Vim pelo site e gostaria de agendar uma visita para conhecer os salões.')}
            variant="outline-dark"
            size="lg"
          >
            Agendar uma visita
          </Button>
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
      </div>
    </section>
  )
}
