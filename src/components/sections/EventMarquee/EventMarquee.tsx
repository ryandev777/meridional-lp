import { eventTypes } from '@/models/company.model'
import styles from './EventMarquee.module.css'

const labels = ['Treinamentos', 'Corporativo', 'Palestras', 'Workshops', 'Convenções']

/** Faixa vermelha com os tipos de evento atendidos, em loop contínuo. */
export default function EventMarquee() {
  const row = [...labels, ...labels]

  return (
    <div className={styles.band}>
      <p className="sr-only">Eventos atendidos: {eventTypes.join(', ')}.</p>
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.list}>
            {row.map((label, i) => (
              <li key={`${copy}-${i}`}>
                {label}
                <svg viewBox="0 0 12 12" className={styles.sep}>
                  <path d="M6 0 12 6 6 12 0 6Z" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
