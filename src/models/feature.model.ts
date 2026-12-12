import type { LucideIcon } from 'lucide-react'
import { Headset, LayoutGrid, MapPin, Presentation, Users } from 'lucide-react'

export interface Feature {
  icon: LucideIcon
  title: string
  text: string
}

export const features: Feature[] = [
  {
    icon: Presentation,
    title: 'Estrutura completa',
    text: 'Salões equipados para receber treinamentos, palestras e convenções com conforto.',
  },
  {
    icon: Headset,
    title: 'Atendimento ágil',
    text: 'Resposta rápida do primeiro contato até o dia do evento.',
  },
  {
    icon: MapPin,
    title: 'Localização privilegiada',
    text: 'Na Aldeota, com acesso fácil para quem vem de qualquer ponto de Fortaleza.',
  },
  {
    icon: Users,
    title: 'Equipe especializada',
    text: 'Profissionais experientes apoiando cada etapa do seu treinamento, workshop ou convenção.',
  },
  {
    icon: LayoutGrid,
    title: 'Ambientes flexíveis',
    text: 'Salas que se adaptam a diferentes formatos de eventos empresariais.',
  },
]

export const aboutHighlights = [
  'Ambientes climatizados e confortáveis',
  'Estrutura completa para treinamentos e convenções',
  'Equipe especializada em eventos corporativos',
  'Localização estratégica e de fácil acesso',
]
