import { motion, useScroll, useTransform } from 'motion/react'
import { MapPin } from 'lucide-react'
import { useRef } from 'react'
import { rooms } from '@/models/room.model'
import { defaultWhatsappMessage, whatsappLink } from '@/services/whatsapp.service'
import Button from '@/components/ui/Button/Button'
import LeadForm from '@/components/ui/LeadForm/LeadForm'
import RoomImage from '@/components/ui/RoomImage/RoomImage'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import styles from './Hero.module.css'

const headline = ['O endereço certo', 'para o seu', 'próximo evento.']
const ease = [0.22, 1, 0.36, 1] as const
const biggestRoom = rooms[rooms.length - 1]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section id="topo" ref={ref} className={styles.hero} aria-labelledby="hero-title">
      {/* Foto da maior sala, revelada da direita para a esquerda */}
      <motion.div
        className={styles.photo}
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        animate={{ clipPath: 'inset(0 0 0 0%)' }}
        transition={{ duration: 1.2, ease, delay: 0.15 }}
      >
        <motion.div className={styles.photoInner} style={{ y: photoY }}>
          <RoomImage room={biggestRoom} eager />
        </motion.div>
      </motion.div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <motion.p
            className={styles.place}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <MapPin size={16} aria-hidden="true" />
            Centro de convenções na Aldeota, Fortaleza
          </motion.p>

          <h1 id="hero-title" className={styles.title}>
            {headline.map((line, i) => (
              <span key={line} className={styles.lineMask}>
                <motion.span
                  className={styles.line}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.75 }}
          >
            <p className={styles.lead}>
              As melhores datas costumam ser reservadas com antecedência. Para treinamentos, workshops,
              palestras ou convenções, garanta agora o espaço certo para receber seus convidados.
            </p>

            <div className={styles.ctas}>
              <Button href="#salas" size="lg">
                Encontrar a sala ideal
              </Button>
              <Button
                href={whatsappLink(defaultWhatsappMessage)}
                variant="outline-light"
                size="lg"
                icon={<WhatsAppIcon size={18} />}
              >
                Falar no WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className={styles.formWrap}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.9 }}
        >
          <LeadForm title="Peça sua proposta" description="Receba um orçamento personalizado em poucas horas." />
        </motion.div>
      </div>

      <motion.dl
        className={`container ${styles.facts}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.15 }}
      >
        <div>
          <dt>Salões</dt>
          <dd>8</dd>
        </div>
        <div>
          <dt>Capacidade por sala</dt>
          <dd>25 a 350</dd>
        </div>
        <div>
          <dt>Convidados por dia</dt>
          <dd>+800</dd>
        </div>
        <div>
          <dt>Anos de experiência</dt>
          <dd>+25</dd>
        </div>
      </motion.dl>
    </section>
  )
}
