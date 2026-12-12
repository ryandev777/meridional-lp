import { company } from '@/models/company.model'

export function whatsappLink(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const defaultWhatsappMessage = 'Olá! Vim pelo site e gostaria de mais informações sobre os salões.'

export function openWhatsapp(message: string): void {
  window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
}

/** Formata enquanto digita: (85) 99999-9999 */
export function maskPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function isValidPhone(masked: string): boolean {
  const d = masked.replace(/\D/g, '')
  return d.length === 10 || d.length === 11
}

/** Mensagem pronta para pedir proposta de uma sala específica */
export function roomProposalMessage(room: { name: string; capacity: number }, guests?: number): string {
  const base = `Olá! Vim pelo site e gostaria de uma proposta para a ${room.name} (até ${room.capacity} pessoas).`
  return guests ? `${base} Meu evento terá cerca de ${guests} convidados.` : base
}
