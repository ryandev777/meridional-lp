import { useEffect, useState } from 'react'

/**
 * Scroll spy: devolve o id da seção que cruza o meio da tela.
 * `ids` deve ser estável (constante de módulo), senão o observer é recriado a cada render.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    if (!els.length) return

    const visible = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting)
        setActive(ids.find((id) => visible.get(id)) ?? null)
      },
      // faixa fina no meio da tela: só uma seção por vez
      { rootMargin: '-45% 0px -54% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])

  return active
}
