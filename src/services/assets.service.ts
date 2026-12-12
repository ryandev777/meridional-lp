/**
 * Base das imagens das salas.
 * Por padrão usa as fotos publicadas no site atual. Depois de rodar
 * `npm run images` (baixa tudo para public/imgs), defina no .env:
 *   VITE_IMAGE_BASE=/imgs
 */
const IMAGE_BASE: string = import.meta.env.VITE_IMAGE_BASE ?? 'https://meridionalcenter.com.br/imgs'

export function imageUrl(fileName: string): string {
  return `${IMAGE_BASE.replace(/\/$/, '')}/${encodeURIComponent(fileName)}`
}
