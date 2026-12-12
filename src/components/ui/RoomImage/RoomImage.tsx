import { useState } from 'react'
import type { Room } from '@/models/room.model'
import styles from './RoomImage.module.css'

interface RoomImageProps {
  room: Room
  className?: string
  eager?: boolean
}

/** Foto da sala com fallback elegante caso a imagem não carregue. */
export default function RoomImage({ room, className, eager }: RoomImageProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`${styles.frame} ${className ?? ''}`} style={{ ['--gem' as string]: room.gem }}>
      {!failed ? (
        <img
          src={room.image}
          alt={`${room.name}, montada em formato auditório`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.fallback} role="img" aria-label={room.name}>
          <span>{room.name.replace('Sala ', '')}</span>
        </div>
      )}
    </div>
  )
}
