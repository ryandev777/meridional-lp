import { useEffect } from 'react'
import type { GemId } from '@/models/room.model'

type Listener = (id: GemId) => void
const listeners = new Set<Listener>()

/** Pede para a galeria de salas mostrar uma sala (ex.: chips da seção de tipos de evento). */
export function requestRoom(id: GemId): void {
  listeners.forEach((l) => l(id))
}

/** A galeria escuta os pedidos. `onRequest` deve ser estável (useCallback). */
export function useRoomRequests(onRequest: Listener): void {
  useEffect(() => {
    listeners.add(onRequest)
    return () => {
      listeners.delete(onRequest)
    }
  }, [onRequest])
}
