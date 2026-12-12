import { useEffect, useRef, type RefObject } from 'react'
import { REDUCED_MOTION_QUERY } from './useMediaQuery'

/**
 * Mantém um carrossel com scroll-snap em sincronia com um índice:
 * índice muda (autoplay, barras) → rola até o item; usuário arrasta → atualiza o índice.
 */
export function useScrollSnapSync(
  scrollerRef: RefObject<HTMLElement | null>,
  index: number,
  onIndex: (i: number) => void,
  enabled: boolean,
) {
  const fromUser = useRef(false)
  const indexRef = useRef(index)
  useEffect(() => {
    indexRef.current = index
  }, [index])

  // índice → posição
  useEffect(() => {
    const el = scrollerRef.current
    if (!el || !enabled) return
    if (fromUser.current) {
      fromUser.current = false
      return
    }
    const item = el.children[index] as HTMLElement | undefined
    if (!item) return
    const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0
    el.scrollTo({
      left: item.offsetLeft - padLeft,
      behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth',
    })
  }, [scrollerRef, index, enabled])

  // posição → índice (depois que a rolagem assenta)
  useEffect(() => {
    const el = scrollerRef.current
    if (!el || !enabled) return
    let timer = 0
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0
        const items = Array.from(el.children) as HTMLElement[]
        let nearest = 0
        let best = Infinity
        items.forEach((item, i) => {
          const d = Math.abs(item.offsetLeft - padLeft - el.scrollLeft)
          if (d < best) {
            best = d
            nearest = i
          }
        })
        if (nearest !== indexRef.current) {
          fromUser.current = true
          onIndex(nearest)
        }
      }, 120)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      el.removeEventListener('scroll', onScroll)
    }
  }, [scrollerRef, enabled, onIndex])
}
