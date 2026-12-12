import { useMotionValueEvent, useReducedMotion, type MotionValue } from 'motion/react'
import { DoorOpen } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { StructureNode } from '@/models/structure.model'
import styles from './StructureDiagram.module.css'

const W = 600
const H = 380
const CX = W / 2
const CY = H / 2
/** Parte do ciclo em que o ponto viaja; no resto o nó fica aceso */
const TRAVEL = 0.65

interface StructureDiagramProps {
  nodes: StructureNode[]
  /** Nó da vez (vem do autoplay) */
  index: number
  /** 0→1 dentro do ciclo do nó da vez */
  progress: MotionValue<number>
  running: boolean
}

/** Posições dos nós numa elipse em volta da sala */
function nodePoint(i: number, n: number): [number, number] {
  const a = ((-90 + (360 * i) / n + 180 / n) * Math.PI) / 180
  return [CX + 225 * Math.cos(a), CY + 138 * Math.sin(a)]
}

function curve([nx, ny]: [number, number]): string {
  const dx = nx - CX
  return `M${CX} ${CY} C${CX + dx * 0.55} ${CY} ${nx - dx * 0.45} ${ny} ${nx} ${ny}`
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

/**
 * A sala no centro, ligada aos nós por curvas. Um ponto de luz viaja até o nó da vez,
 * que acende quando o ponto chega. Os nós anteriores do ciclo continuam acesos.
 */
export default function StructureDiagram({ nodes, index, progress, running }: StructureDiagramProps) {
  const reduce = useReducedMotion()
  const points = nodes.map((_, i) => nodePoint(i, nodes.length))
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const dotRef = useRef<SVGCircleElement>(null)
  const indexRef = useRef(index)
  const [arrived, setArrived] = useState(false)

  useMotionValueEvent(progress, 'change', (p) => {
    const path = pathRefs.current[indexRef.current]
    const dot = dotRef.current
    if (path && dot) {
      const t = easeInOut(Math.min(1, p / TRAVEL))
      const pt = path.getPointAtLength(t * path.getTotalLength())
      dot.setAttribute('cx', String(pt.x))
      dot.setAttribute('cy', String(pt.y))
      dot.style.opacity = p < TRAVEL ? '1' : '0'
    }
    const now = p >= TRAVEL
    setArrived((prev) => (prev === now ? prev : now))
  })

  // guarda o índice para o handler acima (sem recriar a inscrição)
  useEffect(() => {
    indexRef.current = index
  }, [index])

  const isLit = (i: number) => !!reduce || i < index || (i === index && arrived)

  return (
    <div className={styles.diagram} data-running={running}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} aria-hidden="true">
        <defs>
          <radialGradient id="structure-glow">
            <stop offset="0%" stopColor="#e2222b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#e2222b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r={120} fill="url(#structure-glow)" />

        {points.map((pt, i) => (
          <path
            key={nodes[i].id}
            ref={(el) => {
              pathRefs.current[i] = el
            }}
            d={curve(pt)}
            className={`${styles.link} ${isLit(i) || i === index ? styles.linkOn : ''}`}
          />
        ))}

        {!reduce && <circle ref={dotRef} r={5} cx={CX} cy={CY} className={styles.dot} />}

        <circle cx={CX} cy={CY} r={34} className={`${styles.pulse} ${styles.pulseA}`} />
        <circle cx={CX} cy={CY} r={34} className={`${styles.pulse} ${styles.pulseB}`} />
      </svg>

      <span className={styles.center}>
        <DoorOpen size={26} strokeWidth={1.8} aria-hidden="true" />
        <span>Sua sala</span>
      </span>

      {nodes.map(({ id, label, icon: Icon }, i) => (
        <span
          key={id}
          className={`${styles.node} ${isLit(i) ? styles.lit : ''}`}
          style={{ left: `${(points[i][0] / W) * 100}%`, top: `${(points[i][1] / H) * 100}%` }}
        >
          <span className={styles.nodeIcon}>
            <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className={styles.nodeLabel}>{label}</span>
        </span>
      ))}
    </div>
  )
}
