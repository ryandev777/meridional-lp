import type { GemId } from './room.model'

/** Montagem desenhada na ilustração de cada formato */
export type SeatingLayout = 'escolar' | 'auditorio' | 'workshop' | 'palco' | 'u'

export interface EventFormat {
  id: string
  /** Nome curto (indicador e chips) */
  label: string
  /** Palavra gigante em contorno no fundo do painel */
  word: string
  /** Título dividido para destacar uma palavra em vermelho */
  title: { before: string; highlight: string; after?: string }
  text: string
  checklist: string[]
  layout: SeatingLayout
  /** Salas indicadas — vêm do campo `bestFor` de cada sala em room.model */
  roomIds: GemId[]
}

/*
 * Checklists: só itens que o site atual confirma (climatização, equipe de apoio, localização e capacidades).
 * TODO: confirmar com o cliente se as salas também montam em escolar, em U e com mesas de workshop,
 * e as capacidades em cada formato — hoje só existe a capacidade em auditório.
 */
export const eventFormats: EventFormat[] = [
  {
    id: 'treinamentos',
    label: 'Treinamentos',
    word: 'TREINAMENTOS',
    title: { before: 'Treinamentos que a equipe', highlight: 'aproveita', after: 'do começo ao fim' },
    text: 'O ambiente influencia o foco e a participação. Salas climatizadas e confortáveis ajudam a equipe a aproveitar o conteúdo.',
    checklist: [
      'Salas de 40 a 70 pessoas',
      'Ambientes climatizados',
      'Equipe de apoio no dia',
      'Montagem escolar', // TODO: confirmar com o cliente
    ],
    layout: 'escolar',
    roomIds: ['rubi', 'esmeralda-1', 'esmeralda-2'],
  },
  {
    id: 'palestras',
    label: 'Palestras',
    word: 'PALESTRAS',
    title: { before: 'Palestras com', highlight: 'todo mundo', after: 'olhando para o palco' },
    text: 'Formato auditório para capacitações, palestras e reuniões ampliadas, de 60 a 250 lugares.',
    checklist: [
      'Formato auditório',
      'Salas de 60 a 250 pessoas',
      'Ambientes climatizados',
      'Na Aldeota, fácil de chegar',
    ],
    layout: 'auditorio',
    roomIds: ['safira', 'topazio', 'diamante'],
  },
  {
    id: 'workshops',
    label: 'Workshops',
    word: 'WORKSHOPS',
    title: { before: 'Workshops com espaço para', highlight: 'pôr a mão na massa' },
    text: 'Espaços climatizados e flexíveis para atividades práticas em grupo, de 50 a 70 participantes.',
    checklist: [
      'Salas de 50 a 70 pessoas',
      'Ambientes flexíveis',
      'Equipe de apoio no dia',
      'Mesas em grupos', // TODO: confirmar com o cliente
    ],
    layout: 'workshop',
    roomIds: ['esmeralda-1', 'esmeralda-2'],
  },
  {
    id: 'convencoes',
    label: 'Convenções',
    word: 'CONVENÇÕES',
    title: { before: 'Convenções e lançamentos para', highlight: 'até 350', after: 'convidados' },
    text: 'Nossas maiores salas recebem seminários, convenções e lançamentos de médio e grande porte.',
    checklist: [
      'Salas de 250 e 350 pessoas',
      'Formato auditório',
      'Equipe especializada',
      'Localização estratégica',
    ],
    layout: 'palco',
    roomIds: ['diamante', 'brilhante'],
  },
  {
    id: 'corporativo',
    label: 'Corporativo',
    word: 'CORPORATIVO',
    title: { before: 'Reuniões executivas em um', highlight: 'ambiente reservado' },
    text: 'Salas compactas para reuniões executivas, encontros em pequenos grupos e treinamentos de equipe.',
    checklist: [
      'Salas de 25 a 40 pessoas',
      'Ambiente reservado',
      'Atendimento ágil',
      'Montagem em U', // TODO: confirmar com o cliente
    ],
    layout: 'u',
    roomIds: ['turquesa', 'rubi'],
  },
]
