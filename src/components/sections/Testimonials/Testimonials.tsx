import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { testimonials } from '@/models/testimonial.model'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  return (
    <section id="depoimentos" className={styles.section} aria-labelledby="depoimentos-title">
      <div className="container">
        <h2 id="depoimentos-title" className={styles.title}>
          Quem já fez evento aqui
        </h2>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.author}
              className={styles.item}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            >
              <div className={styles.stars} role="img" aria-label={`${t.rating} de 5 estrelas`}>
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
              </div>
              <blockquote>
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption>
                <strong>{t.author}</strong>
                <span>{t.context}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
