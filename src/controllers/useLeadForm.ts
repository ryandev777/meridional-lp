import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { EventType, RoomLayout } from '@/models/company.model'
import { isValidPhone, maskPhone, openWhatsapp } from '@/services/whatsapp.service'

export interface LeadFormValues {
  name: string
  company: string
  phone: string
  eventType: EventType
  guests: string
  /** '' = sem preferência */
  layout: RoomLayout | ''
  date: string
  message: string
}

type Field = keyof LeadFormValues
type Errors = Partial<Record<Field, string>>
export type LeadStatus = 'idle' | 'sent'

const initialValues: LeadFormValues = {
  name: '',
  company: '',
  phone: '',
  eventType: 'Treinamento',
  guests: '',
  layout: '',
  date: '',
  message: '',
}

function validate(v: LeadFormValues): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Informe seu nome.'
  if (!isValidPhone(v.phone)) e.phone = 'Informe um WhatsApp com DDD, ex.: (85) 99999-9999.'
  return e
}

function buildMessage(v: LeadFormValues): string {
  const lines = [
    'Olá! Vim pelo site e gostaria de uma proposta.',
    '',
    `*Nome:* ${v.name.trim()}`,
    ...(v.company.trim() ? [`*Empresa:* ${v.company.trim()}`] : []),
    `*WhatsApp:* ${v.phone}`,
    `*Tipo de evento:* ${v.eventType}`,
  ]
  if (v.guests) lines.push(`*Convidados:* ${v.guests}`)
  if (v.layout) lines.push(`*Formato da sala:* ${v.layout}`)
  if (v.date) lines.push(`*Data prevista:* ${new Date(`${v.date}T12:00:00`).toLocaleDateString('pt-BR')}`)
  if (v.message.trim()) lines.push('', v.message.trim())
  return lines.join('\n')
}

export function useLeadForm(overrides: Partial<LeadFormValues> = {}) {
  const [values, setValues] = useState<LeadFormValues>({ ...initialValues, ...overrides })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<LeadStatus>('idle')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field
    const value = field === 'phone' ? maskPhone(e.target.value) : e.target.value
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    openWhatsapp(buildMessage(values))
    setStatus('sent')
  }

  const reset = () => {
    setValues({ ...initialValues, ...overrides })
    setStatus('idle')
  }

  return { values, errors, status, onChange, onSubmit, reset }
}
