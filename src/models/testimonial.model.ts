export interface Testimonial {
  quote: string
  author: string
  context: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote: 'O espaço superou nossas expectativas. A estrutura ajudou muito no aproveitamento do treinamento.',
    author: 'Fernanda A.',
    context: 'Treinamento corporativo',
    rating: 5,
  },
  {
    quote: 'Atendimento ágil do primeiro contato até o dia do evento. Recomendo para qualquer empresa.',
    author: 'Grupo Corporativo',
    context: 'Evento empresarial',
    rating: 5,
  },
  {
    quote: 'Localização de fácil acesso e salões muito bem preparados para nossa convenção.',
    author: 'Ricardo M.',
    context: 'Convenção',
    rating: 5,
  },
]
