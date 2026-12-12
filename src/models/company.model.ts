export const company = {
  name: 'Meridional Convenções Center',
  shortName: 'Meridional',
  tagline: 'Ambientes preparados para treinamentos, palestras, workshops e convenções corporativas.',
  // TODO: confirmar com o cliente que o Meridional está na Aldeota desde o início (o site atual só diz "+25 anos de mercado")
  signature: 'Na Aldeota há mais de 25 anos.',
  address: 'Av. Santos Dumont, 779 – Aldeota, Fortaleza – CE',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Santos+Dumont+779+Aldeota+Fortaleza',
  mapsEmbed:
    'https://www.google.com/maps?q=Av.+Santos+Dumont,+779+-+Aldeota,+Fortaleza+-+CE&output=embed',
  email: 'contato@meridionalcenter.com.br',
  phones: [
    { label: '(85) 3252-4441', href: 'tel:+558532524441' },
    { label: '(85) 99712-8393', href: 'tel:+5585997128393' },
  ],
  whatsappNumber: '558599728393',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
} as const

export const navLinks = [
  { label: 'Salas', href: '#salas' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Contato', href: '#contato' },
] as const

/** ids das seções observadas pelo scroll spy do header */
export const navSectionIds = navLinks.map((l) => l.href.slice(1))

export const eventTypes = ['Treinamento', 'Corporativo', 'Palestra', 'Workshop', 'Convenção'] as const
export type EventType = (typeof eventTypes)[number]

/** Formatos de montagem que o visitante pode preferir no pedido de proposta */
// TODO: confirmar com o cliente se todas as salas montam em escolar e em U.
export const roomLayouts = ['Auditório', 'Escolar', 'Em U'] as const
export type RoomLayout = (typeof roomLayouts)[number]

export interface Stat {
  value: number
  prefix?: string
  suffix?: string
  label: string
}

export const stats: Stat[] = [
  { value: 640, prefix: '+', label: 'eventos realizados por ano' },
  { value: 25, prefix: '+', label: 'anos de mercado' },
  { value: 8, label: 'salões multiuso' },
  { value: 98, suffix: '%', label: 'de clientes satisfeitos' },
]
