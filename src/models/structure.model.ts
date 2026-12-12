import type { LucideIcon } from 'lucide-react'
import { PersonWheelchair, Headset, LayoutGrid, MapPin, Projector, Snowflake, Users } from 'lucide-react'

export interface StructureNode {
  id: string
  label: string
  text: string
  icon: LucideIcon
  /** Só nós confirmados pelo site atual aparecem no diagrama */
  confirmed: boolean
}

export const structureNodes: StructureNode[] = [
  {
    id: 'climatizacao',
    label: 'Climatização',
    text: 'Todas as salas são climatizadas e confortáveis.',
    icon: Snowflake,
    confirmed: true,
  },
  {
    id: 'equipe',
    label: 'Equipe de apoio',
    text: 'Profissionais experientes apoiando cada etapa do evento.',
    icon: Users,
    confirmed: true,
  },
  {
    id: 'atendimento',
    label: 'Atendimento ágil',
    text: 'Resposta rápida do primeiro contato até o dia do evento.',
    icon: Headset,
    confirmed: true,
  },
  {
    id: 'flexivel',
    label: 'Salas flexíveis',
    text: 'Oito salas, de 25 a 350 lugares, que se adaptam a diferentes formatos.',
    icon: LayoutGrid,
    confirmed: true,
  },
  {
    id: 'localizacao',
    label: 'Localização',
    text: 'Na Av. Santos Dumont, Aldeota: fácil de chegar de qualquer ponto de Fortaleza.',
    icon: MapPin,
    confirmed: true,
  },
  // TODO: confirmar com o cliente — o site atual não fala de projetor, telão nem som.
  {
    id: 'projecao',
    label: 'Projeção e som',
    text: 'Projetor, telão e sonorização nas salas.',
    icon: Projector,
    confirmed: false,
  },
  // TODO: confirmar com o cliente — acessibilidade (rampa, elevador, banheiro adaptado) não está descrita no site.
  {
    id: 'acessibilidade',
    label: 'Acessibilidade',
    text: 'Acesso adaptado para pessoas com mobilidade reduzida.',
    icon: PersonWheelchair,
    confirmed: false,
  },
]

export const visibleStructureNodes = structureNodes.filter((n) => n.confirmed)
