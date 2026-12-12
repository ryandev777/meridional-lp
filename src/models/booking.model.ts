export interface BookingStep {
  title: string
  text: string
}

// TODO: confirmar com o cliente as etapas reais da reserva (sinal, contrato, prazo de resposta).
export const bookingSteps: BookingStep[] = [
  {
    title: 'Você conta o evento',
    text: 'Pelo formulário ou pelo WhatsApp: tipo de evento, número de convidados e data prevista.',
  },
  {
    title: 'Indicamos a sala e enviamos a proposta',
    text: 'Com base no público e no formato, sugerimos a sala certa e mandamos a proposta.',
  },
  {
    title: 'Data reservada',
    text: 'Com a proposta aprovada, a data fica garantida para o seu evento.',
  },
  {
    title: 'Dia do evento',
    text: 'A equipe de apoio do Meridional acompanha o seu evento do início ao fim.',
  },
]
