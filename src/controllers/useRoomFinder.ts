import { useCallback, useMemo, useState } from 'react'
import { MAX_GUESTS, MIN_GUESTS, rooms, type Room } from '@/models/room.model'

/**
 * A régua usa escala quadrática: as salas pequenas (25–100) ficam
 * espaçadas o bastante para serem clicáveis, e as grandes (250–350)
 * continuam no fim da régua.
 */
const SPAN = MAX_GUESTS - MIN_GUESTS

export function guestsToPosition(guests: number): number {
  return Math.sqrt(Math.max(0, guests - MIN_GUESTS) / SPAN)
}

export function positionToGuests(position: number): number {
  const raw = MIN_GUESTS + SPAN * position * position
  return Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, Math.round(raw / 5) * 5))
}

export function roomForGuests(guests: number): Room {
  return rooms.find((r) => r.capacity >= guests) ?? rooms[rooms.length - 1]
}

export function useRoomFinder(initialGuests = 80) {
  const [guests, setGuests] = useState(initialGuests)
  const [pinned, setPinned] = useState<Room | null>(null)

  const room = useMemo(() => pinned ?? roomForGuests(guests), [pinned, guests])

  /** Salas que também comportam o público, além da recomendada */
  const alternatives = useMemo(
    () => rooms.filter((r) => r.capacity >= guests && r.id !== room.id).slice(0, 2),
    [guests, room.id],
  )

  const setFromSlider = useCallback((position: number) => {
    setPinned(null)
    setGuests(positionToGuests(position))
  }, [])

  const selectRoom = useCallback((r: Room) => {
    setPinned(r)
    setGuests(r.capacity)
  }, [])

  return {
    guests,
    room,
    alternatives,
    position: guestsToPosition(guests),
    setFromSlider,
    selectRoom,
  }
}
