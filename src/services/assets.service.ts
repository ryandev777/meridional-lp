/** Pasta das fotos das salas já otimizadas para web (geradas por scripts/optimize-images.ps1) */
const ROOM_PHOTOS = '/imgs/salas'

export interface RoomPhoto {
  /** versão grande (até 1600px de largura) */
  image: string
  /** 800px e 1600px: o navegador escolhe pelo tamanho em que a foto aparece */
  srcSet: string
}

/**
 * Foto da sala em tamanho de web. As originais têm até 6016×4012 px (17 MB) e, decodificadas,
 * ocupam ~96 MB cada: carregar várias de uma vez trava a rolagem.
 */
export function roomPhoto(id: string): RoomPhoto {
  return {
    image: `${ROOM_PHOTOS}/${id}-1600.jpg`,
    srcSet: `${ROOM_PHOTOS}/${id}-800.jpg 800w, ${ROOM_PHOTOS}/${id}-1600.jpg 1600w`,
  }
}
