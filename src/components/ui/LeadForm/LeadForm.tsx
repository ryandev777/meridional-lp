import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { useId } from 'react'
import { eventTypes } from '@/models/company.model'
import { useLeadForm } from '@/controllers/useLeadForm'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import Button from '@/components/ui/Button/Button'
import styles from './LeadForm.module.css'

interface LeadFormProps {
  variant?: 'compact' | 'full'
  title: string
  description?: string
}

export default function LeadForm({ variant = 'compact', title, description }: LeadFormProps) {
  const { values, errors, status, onChange, onSubmit, reset } = useLeadForm()
  const uid = useId()
  const id = (f: string) => `${uid}-${f}`
  const full = variant === 'full'

  return (
    <div className={`${styles.card} ${full ? styles.full : ''}`}>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className={styles.sent}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="status"
          >
            <CheckCircle2 size={40} strokeWidth={1.6} className={styles.sentIcon} />
            <h3 className={styles.title}>Mensagem pronta no WhatsApp</h3>
            <p className={styles.desc}>
              Abrimos o WhatsApp com os dados do seu evento. É só tocar em enviar que a nossa equipe responde
              com a proposta.
            </p>
            <button type="button" className={styles.link} onClick={reset}>
              Preencher outro pedido
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className={styles.title}>{title}</h3>
            {description && <p className={styles.desc}>{description}</p>}

            <div className={styles.grid}>
              <Field label="Nome" htmlFor={id('name')} error={errors.name} wide={!full}>
                <input
                  id={id('name')}
                  name="name"
                  autoComplete="name"
                  placeholder="Seu nome completo"
                  value={values.name}
                  onChange={onChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? id('name-err') : undefined}
                />
              </Field>

              <Field label="WhatsApp" htmlFor={id('phone')} error={errors.phone}>
                <input
                  id={id('phone')}
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="(85) 99999-9999"
                  value={values.phone}
                  onChange={onChange}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? id('phone-err') : undefined}
                />
              </Field>

              <Field label="Tipo de evento" htmlFor={id('eventType')}>
                <select id={id('eventType')} name="eventType" value={values.eventType} onChange={onChange}>
                  {eventTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>

              {full && (
                <>
                  <Field label="Convidados (aprox.)" htmlFor={id('guests')} optional>
                    <input
                      id={id('guests')}
                      name="guests"
                      type="number"
                      min={1}
                      max={2000}
                      inputMode="numeric"
                      placeholder="Ex.: 80"
                      value={values.guests}
                      onChange={onChange}
                    />
                  </Field>
                  <Field label="Data prevista" htmlFor={id('date')} optional>
                    <input id={id('date')} name="date" type="date" value={values.date} onChange={onChange} />
                  </Field>
                  <Field label="Mensagem" htmlFor={id('message')} optional wide>
                    <textarea
                      id={id('message')}
                      name="message"
                      rows={3}
                      placeholder="Conte o formato do evento, horário, coffee break…"
                      value={values.message}
                      onChange={onChange}
                    />
                  </Field>
                </>
              )}
            </div>

            <Button type="submit" size="lg" block icon={<WhatsAppIcon size={18} />}>
              Receber proposta no WhatsApp
            </Button>
            <p className={styles.note}>Resposta em poucas horas, em horário comercial.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

interface FieldProps {
  label: string
  htmlFor: string
  error?: string
  optional?: boolean
  wide?: boolean
  children: React.ReactNode
}

function Field({ label, htmlFor, error, optional, wide, children }: FieldProps) {
  return (
    <div className={`${styles.field} ${wide ? styles.wide : ''} ${error ? styles.hasError : ''}`}>
      <label htmlFor={htmlFor}>
        {label}
        {optional && <span className={styles.optional}> (opcional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            id={`${htmlFor}-err`}
            className={styles.error}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
