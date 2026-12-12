import { useEffect, useRef } from 'react'
import { useInViewport } from '@/controllers/useInViewport'
import { REDUCED_MOTION_QUERY } from '@/controllers/useMediaQuery'
import styles from './ParticleField.module.css'

interface Particle {
  x: number
  y: number
  /** profundidade 0.2 (longe) → 1 (perto): define tamanho, velocidade e parallax */
  z: number
  r: number
  phase: number
  red: boolean
}

interface ParticleFieldProps {
  /** Partículas por 10.000 px² */
  density?: number
  className?: string
}

/**
 * Céu de pontos que deriva devagar e reage de leve ao mouse (parallax por profundidade).
 * O loop só roda com o canvas na tela e a aba visível; com movimento reduzido, desenha um quadro estático.
 */
export default function ParticleField({ density = 1.1, className }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const active = useInViewport(canvasRef)
  const particles = useRef<Particle[]>([])
  const size = useRef({ w: 0, h: 0 })
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  // Tamanho, DPR e população (recria ao redimensionar)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      size.current = { w: width, h: height }
      const count = Math.min(220, Math.round(((width * height) / 10000) * density))
      particles.current = Array.from({ length: count }, () => {
        const z = 0.2 + Math.random() * 0.8
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: 0.4 + z * 1.3,
          phase: Math.random() * Math.PI * 2,
          red: Math.random() < 0.06,
        }
      })
      draw(ctx, 0)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [density])

  // Loop de animação
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !active) return
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      draw(ctx, 0)
      return
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.current.tx = (e.clientX - r.left) / r.width - 0.5
      pointer.current.ty = (e.clientY - r.top) / r.height - 0.5
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 16.67
      last = now
      const { w, h } = size.current
      const p = pointer.current
      p.x += (p.tx - p.x) * 0.05
      p.y += (p.ty - p.y) * 0.05
      for (const s of particles.current) {
        s.x += 0.06 * s.z * dt
        s.y -= 0.035 * s.z * dt
        if (s.x > w + 10) s.x = -10
        if (s.y < -10) s.y = h + 10
      }
      draw(ctx, now)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [active])

  function draw(ctx: CanvasRenderingContext2D, time: number) {
    const { w, h } = size.current
    const p = pointer.current
    ctx.clearRect(0, 0, w, h)
    for (const s of particles.current) {
      // parallax: os pontos de perto se deslocam mais com o mouse
      const x = s.x - p.x * 40 * s.z
      const y = s.y - p.y * 30 * s.z
      const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0012 + s.phase)
      const alpha = (0.15 + s.z * 0.55) * twinkle
      ctx.beginPath()
      ctx.arc(x, y, s.r, 0, Math.PI * 2)
      ctx.fillStyle = s.red ? `rgba(226, 34, 43, ${alpha + 0.2})` : `rgba(255, 255, 255, ${alpha})`
      ctx.fill()
    }
  }

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className ?? ''}`} aria-hidden="true" />
}
