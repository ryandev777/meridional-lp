import { useCallback, useSyncExternalStore } from 'react'

/** Acompanha uma media query (ex.: '(max-width: 899px)'). */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Abaixo de 900px tudo o que é pinado/horizontal vira pilha vertical. */
export const MOBILE_QUERY = '(max-width: 899px)'
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
