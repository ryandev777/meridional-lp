import type { LucideIcon } from 'lucide-react'
import { Clock, Layers, MapPinned, Users } from 'lucide-react'
import type { GemId } from './room.model'

export interface Challenge {
  id: string
  icon: LucideIcon
  /** O sinal, do ponto de vista de quem organiza o evento */
  title: string
  description: string
  solution: {
    title: string
    text: string
    /** Mini fluxo de 3 etapas */
    steps: [string, string, string]
    room: GemId
  }
}

export const challenges: Challenge[] = [
  {
    id: 'equipe-nao-cabe',
    icon: Users,
    title: 'Equipe não cabe na sala da empresa',
    description: 'A sala de reuniões serve para o dia a dia, mas não para o treinamento da equipe inteira.',
    solution: {
      title: 'Uma sala do tamanho do seu público',
      text: 'São oito salas, de 25 a 350 lugares. Você diz quantas pessoas vêm e indicamos a que se encaixa melhor.',
      steps: ['Você diz quantas pessoas vêm', 'Indicamos a sala certa', 'Proposta pelo WhatsApp'],
      room: 'safira',
    },
  },
  {
    id: 'varios-bairros',
    icon: MapPinned,
    title: 'Convidados vindos de vários bairros',
    description: 'Gente de toda a cidade precisa chegar ao evento sem complicação.',
    solution: {
      title: 'Um endereço central na Aldeota',
      text: 'O Meridional fica na Av. Santos Dumont, com acesso fácil para quem vem de qualquer ponto de Fortaleza.',
      steps: ['Av. Santos Dumont, 779', 'Acesso fácil de toda Fortaleza', 'Convidados chegam no horário'],
      room: 'topazio',
    },
  },
  {
    id: 'sem-tempo',
    icon: Clock,
    title: 'Sem tempo para montar estrutura',
    description: 'Cuidar de espaço, climatização e apoio tira o tempo de quem precisa preparar o conteúdo.',
    solution: {
      title: 'Sala pronta e equipe de apoio',
      text: 'Ambientes climatizados e confortáveis, com uma equipe especializada apoiando cada etapa do evento.',
      steps: ['Sala climatizada e confortável', 'Equipe de apoio no dia', 'Você foca no conteúdo'],
      room: 'esmeralda-2',
    },
  },
  {
    id: 'varias-turmas',
    icon: Layers,
    title: 'Várias turmas no mesmo dia',
    description: 'Treinamentos em paralelo para grupos diferentes, cada um com o seu espaço.',
    // TODO: confirmar com o cliente se dá para reservar várias salas no mesmo dia.
    solution: {
      title: 'Oito salas no mesmo endereço',
      text: 'Salas de tamanhos diferentes lado a lado: cada turma no espaço certo, sem espalhar o evento pela cidade.',
      steps: ['Conte as turmas e horários', 'Combinamos a sala de cada grupo', 'Tudo no mesmo endereço'],
      room: 'esmeralda-1',
    },
  },
]
