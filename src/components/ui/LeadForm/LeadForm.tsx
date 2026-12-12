import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { eventTypes, roomLayouts } from '@/models/company.model'
import { useLeadForm } from '@/controllers/useLeadForm'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import Button from '@/components/ui/Button/Button'
import ChipGroup from '@/components/ui/ChipGroup/ChipGroup'
import styles from './LeadForm.module.css'

const eventOptions = eventTypes.map((t) => ({ value: t, label: t }))
const layoutOptions = [{ value: '', label: 'Sem preferência' }, ...roomLayouts.map((l) => ({ value: l, label: l }))]
const ease = [0.22, 1, 0.36, 1] as const

interface LeadFormProps {
  title: string
  description?: string
}

/** Cartão branco com o pedido de proposta completo. Ao enviar, abre o WhatsApp com a mensagem pronta. */
export default function LeadForm({ title, description }: LeadFormProps) {
  const { values, errors, status, onChange, onSubmit, reset } = useLeadForm()
  const uid = useId()
  const id = (f: string) => `${uid}-${f}`

  return (
    <div className={styles.card}>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className={styles.sent}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
            role="status"
          >
            <CheckCircle2 size={40} strokeWidth={1.6} className={styles.sentIcon} />
            <h3 className={styles.title}>Mensagem pronta no WhatsApp</h3>
            <p className={styles.desc}>
              Abrimos o WhatsApp com os dados do seu evento. É só tocar em enviar que a nossa equipe responde com a
              proposta.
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
            transition={{ duration: 0.35, ease }}
          >
            <h3 className={styles.title}>{title}</h3>
            {description && <p className={styles.desc}>{description}</p>}

            <div className={styles.grid}>
              <Field label="Nome" htmlFor={id('name')} error={errors.name}>
                <input
                  id={id('name')}
                  name="name"
                  autoComplete="name"
                  placeholder="Seu nome"
                  value={values.name}
                  onChange={onChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? `${id('name')}-err` : undefined}
                />
              </Field>

              <Field label="Empresa" htmlFor={id('company')} optional>
                <input
                  id={id('company')}
                  name="company"
                  autoComplete="organization"
                  placeholder="Nome da empresa"
                  value={values.company}
                  onChange={onChange}
                />
              </Field>

              <div className={styles.wide}>
                <ChipGroup
                  legend="Tipo de evento"
                  name="eventType"
                  options={eventOptions}
                  value={values.eventType}
                  onChange={onChange}
                />
              </div>

              <Field label="Número de convidados" htmlFor={id('guests')} optional>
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

              <div className={styles.wide}>
                <ChipGroup
                  legend="Formato da sala"
                  name="layout"
                  options={layoutOptions}
                  value={values.layout}
                  onChange={onChange}
                  optional
                />
              </div>

              <Field label="Seu WhatsApp" htmlFor={id('phone')} error={errors.phone} wide>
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
                  aria-describedby={errors.phone ? `${id('phone')}-err` : undefined}
                />
              </Field>

              <Field label="Mensagem" htmlFor={id('message')} optional wide>
                <textarea
                  id={id('message')}
                  name="message"
                  rows={3}
                  placeholder="Conte o horário, a duração e o que mais for importante para o evento."
                  value={values.message}
                  onChange={onChange}
                />
              </Field>
            </div>

            <Button type="submit" size="lg" block icon={<WhatsAppIcon size={18} />}>
              Enviar pedido pelo WhatsApp
            </Button>
            <p className={styles.note}>Suas respostas vão como mensagem para o nosso WhatsApp.</p>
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
  children: ReactNode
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
