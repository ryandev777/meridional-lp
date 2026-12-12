import { motion } from 'motion/react'
import { features } from '@/models/feature.model'
import styles from './Features.module.css'

export default function Features() {
  return (
    <section id="estrutura" className={styles.section} aria-labelledby="estrutura-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.aside}>
          <h2 id="estrutura-title" className={styles.title}>
            O espaço também faz parte do evento
          </h2>
          <p className={styles.statement}>
            Conforto, acessibilidade, estrutura e organização mudam a forma como os participantes vivem o seu
            treinamento. Escolher o lugar certo é uma decisão que pesa no resultado.
          </p>
        </div>

        <ul className={styles.list}>
          {features.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
            >
              <span className={styles.icon}>
                <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
