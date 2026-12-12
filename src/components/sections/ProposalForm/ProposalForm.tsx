import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm/LeadForm'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import styles from './ProposalForm.module.css'

const promises = ['Sem compromisso', 'Resposta direta pelo WhatsApp', 'Indicamos a sala certa para o seu público']
const ease = [0.22, 1, 0.36, 1] as const

export default function ProposalForm() {
  return (
    <section id="proposta" className={styles.section} aria-labelledby="proposta-title">
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.formCol}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 0.8, ease }}
        >
          <LeadForm title="Conte como vai ser o seu evento" />
        </motion.div>

        <div className={styles.copy}>
          <SectionLabel tone="dark">Pedido de proposta</SectionLabel>
          <h2 id="proposta-title" className={styles.title}>
            Receba uma proposta <em>sob medida</em> para o seu evento
          </h2>
          <p className={styles.text}>
            Preencha o que já souber: tipo de evento, número de convidados e data. A nossa equipe responde pelo WhatsApp
            com a sala indicada e a proposta.
          </p>

          <ul className={styles.promises}>
            {promises.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.1 }}
              >
                <span className={styles.check}>
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                </span>
                {p}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
