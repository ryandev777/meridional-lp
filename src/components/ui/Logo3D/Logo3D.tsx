import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { SVGLoader, type SVGResult } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useInViewport } from '@/controllers/useInViewport'
import { REDUCED_MOTION_QUERY, useMediaQuery } from '@/controllers/useMediaQuery'
import { usePointerTilt, type TiltTarget } from '@/controllers/usePointerTilt'
import styles from './Logo3D.module.css'

/** Trocável: qualquer SVG de formas preenchidas funciona. Formas vermelhas viram a "peça acesa". */
const MARK_URL = '/brand/meridional-mark.svg'
/** Largura do objeto na cena, em unidades do three */
const WORLD_WIDTH = 4.4
const DEG = Math.PI / 180
/** Camadas em Z: a estrela flutua à frente do nome, e a perspectiva separa os dois ao girar */
const STAR_Z = 0.28
const WORD_Z = -0.12
/** Pose de repouso levemente de lado, para a espessura aparecer mesmo parado */
const REST_X = 4 * DEG
const REST_Y = -16 * DEG

/* ---------- Geometria ---------- */

interface Piece {
  geometry: THREE.ExtrudeGeometry
  accent: boolean
}

interface Mark {
  pieces: Piece[]
  /** escala SVG → mundo */
  scale: number
  center: THREE.Vector3
  /** centro das peças vermelhas (onde fica o brilho), já em coordenadas do mundo */
  glow: THREE.Vector3
  glowSize: number
  frontZ: number
}

/** Largura média dos traços: para formas finas, área ≈ perímetro/2 × largura */
function strokeWidth(shapes: THREE.Shape[]): number {
  let area = 0
  let perimeter = 0
  for (const s of shapes) {
    const pts = s.getPoints()
    area += Math.abs(THREE.ShapeUtils.area(pts))
    for (const h of s.holes) area -= Math.abs(THREE.ShapeUtils.area(h.getPoints()))
    for (const ring of [pts, ...s.holes.map((h) => h.getPoints())]) {
      for (let i = 0; i < ring.length; i++) perimeter += ring[i].distanceTo(ring[(i + 1) % ring.length])
    }
  }
  return perimeter ? (2 * area) / perimeter : 1
}

function buildMark(data: SVGResult): Mark {
  const parsed = data.paths.map((path) => ({
    shapes: path.toShapes(),
    accent: path.color.r - path.color.g > 0.3,
  }))
  const allShapes = parsed.flatMap((p) => p.shapes)
  const w = strokeWidth(allShapes)

  const pieces: Piece[] = parsed
    .filter((p) => p.shapes.length)
    .map(({ shapes, accent }) => {
      // grupo 0 da geometria = frente/fundo, grupo 1 = lateral e bisel (ganham outro material)
      const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: w * (accent ? 2.6 : 1.8),
        bevelEnabled: true,
        bevelThickness: w * 0.22,
        bevelSize: w * 0.12,
        bevelSegments: 8,
        curveSegments: 10,
      })
      geometry.computeBoundingBox()
      return { geometry, accent }
    })

  const box = new THREE.Box3()
  const accentBox = new THREE.Box3()
  for (const p of pieces) {
    box.union(p.geometry.boundingBox!)
    if (p.accent) accentBox.union(p.geometry.boundingBox!)
  }
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const scale = WORLD_WIDTH / size.x

  const ref = accentBox.isEmpty() ? box : accentBox
  const ac = ref.getCenter(new THREE.Vector3())
  // Y do SVG cresce para baixo: inverte
  const glow = new THREE.Vector3((ac.x - center.x) * scale, -(ac.y - center.y) * scale, 0)
  const glowSize = ref.getSize(new THREE.Vector3()).x * scale

  return { pieces, scale, center, glow, glowSize, frontZ: (box.max.z - center.z) * scale + STAR_Z }
}

/* ---------- Textura do brilho (gerada em canvas) ---------- */

function makeGlowTexture(): THREE.CanvasTexture {
  const size = 256
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const mid = size / 2

  const halo = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid)
  halo.addColorStop(0, 'rgba(255,220,220,1)')
  halo.addColorStop(0.08, 'rgba(255,60,70,0.7)')
  halo.addColorStop(0.3, 'rgba(226,34,43,0.18)')
  halo.addColorStop(1, 'rgba(226,34,43,0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, size, size)

  // raios em cruz, finos e sumindo nas pontas
  for (const vertical of [false, true]) {
    const g = vertical ? ctx.createLinearGradient(0, 0, 0, size) : ctx.createLinearGradient(0, 0, size, 0)
    g.addColorStop(0, 'rgba(255,200,200,0)')
    g.addColorStop(0.5, 'rgba(255,230,230,0.9)')
    g.addColorStop(1, 'rgba(255,200,200,0)')
    ctx.fillStyle = g
    if (vertical) ctx.fillRect(mid - 1.5, 0, 3, size)
    else ctx.fillRect(0, mid - 1.5, size, 3)
  }

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/* ---------- Cena ---------- */

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

interface SceneProps {
  tilt: RefObject<TiltTarget>
  reduce: boolean
  /** segundos até a entrada, contados do carregamento da página */
  delay: number
  onReady: () => void
}

function Scene({ tilt, reduce, delay, onReady }: SceneProps) {
  const gl = useThree((st) => st.gl)
  const invalidate = useThree((st) => st.invalidate)

  // Ambiente gerado localmente (sem HDR de CDN); vai para scene.environment via attach
  const envMap = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const tex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()
    return tex
  }, [gl])
  useEffect(() => () => envMap.dispose(), [envMap])

  const data = useLoader(SVGLoader, MARK_URL)
  const mark = useMemo(() => buildMark(data), [data])

  const glowTexture = useMemo(() => makeGlowTexture(), [])
  // um material por peça (vermelha / perolada), mexidos só pelos refs no useFrame
  const materialRefs = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])

  useEffect(
    () => () => {
      mark.pieces.forEach((p) => p.geometry.dispose())
      glowTexture.dispose()
    },
    [mark, glowTexture],
  )

  useEffect(() => {
    onReady()
    invalidate()
  }, [onReady, invalidate])

  const group = useRef<THREE.Group>(null)
  const spot = useRef<THREE.SpotLight>(null)
  const glow = useRef<THREE.Sprite>(null)
  const clock = useRef({ t: 0, start: delay, tiltX: 0, tiltY: 0 })
  // a entrada conta a partir do carregamento da página, para casar com o título
  useEffect(() => {
    clock.current.start = Math.max(0, delay - performance.now() / 1000)
  }, [delay])

  useFrame((_, rawDelta) => {
    const g = group.current
    if (!g) return
    const dt = Math.min(rawDelta, 0.05)
    const c = clock.current
    c.t += dt

    // 1. Entrada (uma vez)
    const enter = reduce ? 1 : easeOutCubic(THREE.MathUtils.clamp((c.t - c.start) / 1.2, 0, 1))
    g.scale.setScalar(0.6 + 0.4 * enter)
    const opaque = enter >= 1
    for (const m of materialRefs.current) {
      if (!m) continue
      m.opacity = enter
      if (m.transparent === opaque) {
        m.transparent = !opaque
        m.needsUpdate = true
        invalidate() // no modo "demand" o quadro seguinte precisa sair com o material novo
      }
    }

    // 2. Idle: rotação Y oscilando ±18° em volta da pose de repouso
    const idle = reduce ? 0 : Math.sin(c.t * 0.45) * 18 * DEG * enter

    // 3. Mouse, amortecido
    // no eixo X inclina menos: a estrela (à frente) desceria sobre o nome
    c.tiltX = THREE.MathUtils.damp(c.tiltX, tilt.current.x * 0.6, 4, dt)
    c.tiltY = THREE.MathUtils.damp(c.tiltY, tilt.current.y, 4, dt)

    g.rotation.y = REST_Y - 60 * DEG * (1 - enter) + idle + c.tiltY
    g.rotation.x = REST_X + c.tiltX

    // 4. Reflexo: a spot varre a superfície a cada ~7s e volta para o lugar
    if (spot.current) {
      const cycle = (c.t % 7) / 7
      const sweep = cycle > 0.75 ? Math.sin(easeInOut((cycle - 0.75) / 0.25) * Math.PI) : 0
      spot.current.position.x = -1.5 + sweep * 7
    }

    // brilho pulsando devagar
    if (glow.current) {
      const pulse = reduce ? 1 : 1 + Math.sin(c.t * 1.6) * 0.08
      glow.current.scale.setScalar(mark.glowSize * 0.8 * pulse)
      ;(glow.current.material as THREE.SpriteMaterial).opacity = (reduce ? 0.5 : 0.42 + Math.sin(c.t * 1.6) * 0.12) * enter
    }
  })

  const { pieces, scale, center } = mark

  return (
    <>
      <primitive object={envMap} attach="environment" />
      <ambientLight intensity={0.25} />
      <directionalLight position={[2.5, 2, 4]} intensity={0.9} />
      {/* recorte azulado por trás */}
      <directionalLight position={[-2, 1.5, -4]} intensity={2.4} color="#7fa2ff" />
      <spotLight ref={spot} position={[-1.5, 5, 4]} angle={0.45} penumbra={0.85} intensity={70} distance={20} decay={2} />

      <Float enabled={!reduce} speed={1.3} rotationIntensity={0} floatIntensity={0.6} floatingRange={[-0.06, 0.06]}>
        <group ref={group}>
          {pieces.map((p, i) => (
            // cada peça na sua camada de profundidade
            <group key={i} position-z={p.accent ? STAR_Z : WORD_Z}>
              {/* SVG → mundo: centraliza, normaliza e inverte o Y */}
              <mesh
                geometry={p.geometry}
                scale={[scale, -scale, scale]}
                position={[-center.x * scale, center.y * scale, -center.z * scale]}
              >
                {p.accent ? (
                  <>
                    <meshPhysicalMaterial
                      attach="material-0"
                      ref={(m) => {
                        materialRefs.current[i * 2] = m
                      }}
                      color="#b5111a"
                      emissive="#e2222b"
                      emissiveIntensity={0.2}
                      // sem ACES: ele lava os realces do vermelho para salmão
                      toneMapped={false}
                      metalness={0}
                      roughness={0.22}
                      specularIntensity={0.4}
                      clearcoat={0.6}
                      clearcoatRoughness={0.08}
                      envMapIntensity={0.12}
                      transparent
                    />
                    {/* lateral: vermelho fundo, para a espessura ler como volume */}
                    <meshPhysicalMaterial
                      attach="material-1"
                      ref={(m) => {
                        materialRefs.current[i * 2 + 1] = m
                      }}
                      color="#5e070c"
                      emissive="#8a0d14"
                      emissiveIntensity={0.15}
                      toneMapped={false}
                      metalness={0}
                      roughness={0.45}
                      specularIntensity={0.35}
                      clearcoat={0.15}
                      clearcoatRoughness={0.3}
                      envMapIntensity={0.08}
                      transparent
                    />
                  </>
                ) : (
                  <>
                    <meshPhysicalMaterial
                      attach="material-0"
                      ref={(m) => {
                        materialRefs.current[i * 2] = m
                      }}
                      color="#f2f4f9"
                      metalness={0.2}
                      roughness={0.25}
                      clearcoat={1}
                      clearcoatRoughness={0.1}
                      transparent
                    />
                    {/* lateral: prata mais escura */}
                    <meshPhysicalMaterial
                      attach="material-1"
                      ref={(m) => {
                        materialRefs.current[i * 2 + 1] = m
                      }}
                      color="#7c8597"
                      metalness={0.55}
                      roughness={0.3}
                      clearcoat={1}
                      clearcoatRoughness={0.12}
                      transparent
                    />
                  </>
                )}
              </mesh>
            </group>
          ))}
          <sprite ref={glow} position={[mark.glow.x, mark.glow.y, mark.frontZ + 0.05]}>
            <spriteMaterial
              map={glowTexture}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              transparent
              color="#ff3b45"
            />
          </sprite>
        </group>
      </Float>
    </>
  )
}

/* ---------- Componente ---------- */

interface Logo3DProps {
  /** Área que captura o mouse (normalmente a seção inteira) */
  areaRef: RefObject<HTMLElement | null>
  /** Segundos até a entrada, para sincronizar com o título */
  delay?: number
  className?: string
}

/**
 * Logo do Meridional como objeto 3D real (WebGL): formas do SVG extrudadas com bisel,
 * materiais com clearcoat, ambiente gerado localmente e brilho sobre a peça vermelha.
 * Só renderiza com o hero na tela e a aba visível; com movimento reduzido mostra só a pose final.
 */
export default function Logo3D({ areaRef, delay = 0, className }: Logo3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const active = useInViewport(wrapRef, '80px')
  const reduce = useMediaQuery(REDUCED_MOTION_QUERY)
  const tilt = usePointerTilt(areaRef, 15)
  const [ready, setReady] = useState(false)
  const onReady = useMemo(() => () => setReady(true), [])

  return (
    <div ref={wrapRef} className={`${styles.wrap} ${className ?? ''}`} aria-hidden="true">
      {/* Logo estática até o 3D ficar pronto */}
      <img className={styles.fallback} data-hidden={ready} src="/imgs/logo-meridional.png" alt="" />
      <Canvas
        className={styles.canvas}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1 }}
        camera={{ position: [0, 0, 5.4], fov: 41 }}
        frameloop={reduce ? 'demand' : active ? 'always' : 'never'}
      >
        <Suspense fallback={null}>
          <Scene tilt={tilt} reduce={reduce} delay={delay} onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  )
}
