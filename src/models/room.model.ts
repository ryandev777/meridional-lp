import { roomPhoto } from '@/services/assets.service'

export type GemId =
  | 'turquesa'
  | 'rubi'
  | 'esmeralda-1'
  | 'safira'
  | 'esmeralda-2'
  | 'topazio'
  | 'diamante'
  | 'brilhante'

export interface Room {
  id: GemId
  name: string
  /** Capacidade máxima em formato auditório */
  capacity: number
  description: string
  bestFor: string
  /** Cor da pedra que dá nome à sala — usada como marcação visual */
  gem: string
  /** foto em tamanho de web (até 1600px) */
  image: string
  /** versões 800px e 1600px para o atributo srcset */
  srcSet: string
}

export const rooms: Room[] = [
  {
    id: 'turquesa',
    name: 'Sala Turquesa',
    capacity: 25,
    description:
      'Ambiente compacto e reservado, ideal para reuniões executivas e encontros em pequenos grupos.',
    bestFor: 'Reuniões executivas',
    gem: '#1fb5ad',
    ...roomPhoto('turquesa'),
  },
  {
    id: 'rubi',
    name: 'Sala Rubi',
    capacity: 40,
    description: 'Ambiente aconchegante e funcional, indicado para reuniões e treinamentos em grupo.',
    bestFor: 'Treinamentos em grupo',
    gem: '#c8143c',
    ...roomPhoto('rubi'),
  },
  {
    id: 'esmeralda-1',
    name: 'Sala Esmeralda I',
    capacity: 50,
    description: 'Espaço climatizado e bem estruturado, perfeito para workshops e treinamentos práticos.',
    bestFor: 'Workshops práticos',
    gem: '#1f9d6b',
    ...roomPhoto('esmeralda-1'),
  },
  {
    id: 'safira',
    name: 'Sala Safira',
    capacity: 60,
    description:
      'Ambiente versátil e confortável, preparado para palestras, capacitações e reuniões ampliadas.',
    bestFor: 'Palestras e capacitações',
    gem: '#2f5fd0',
    ...roomPhoto('safira'),
  },
  {
    id: 'esmeralda-2',
    name: 'Sala Esmeralda II',
    capacity: 70,
    description: 'Espaço amplo e flexível, ideal para treinamentos e workshops de médio porte.',
    bestFor: 'Treinamentos de médio porte',
    gem: '#168a5c',
    ...roomPhoto('esmeralda-2'),
  },
  {
    id: 'topazio',
    name: 'Sala Topázio',
    capacity: 100,
    description: 'Ambiente prático e bem equipado, ótimo para palestras e treinamentos corporativos.',
    bestFor: 'Palestras corporativas',
    gem: '#e8a33d',
    ...roomPhoto('topazio'),
  },
  {
    id: 'diamante',
    name: 'Sala Diamante',
    capacity: 250,
    description:
      'Espaço amplo e bem estruturado, perfeito para palestras, seminários e convenções de médio porte.',
    bestFor: 'Seminários e convenções',
    gem: '#b9c6d6',
    ...roomPhoto('diamante'),
  },
  {
    id: 'brilhante',
    name: 'Sala Brilhante',
    capacity: 350,
    description: 'Nossa maior sala, ideal para grandes convenções, lançamentos e eventos corporativos.',
    bestFor: 'Grandes convenções e lançamentos',
    gem: '#eef2f7',
    ...roomPhoto('brilhante'),
  },
]

export const MIN_GUESTS = 10
export const MAX_GUESTS = rooms[rooms.length - 1].capacity
