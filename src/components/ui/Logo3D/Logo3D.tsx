import { Canvas, createPortal, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Float, Lightformer, PresentationControls } from '@react-three/drei'
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { SVGLoader, type SVGResult } from 'three/examples/jsm/loaders/SVGLoader.js'
import { useInViewport } from '@/controllers/useInViewport'
import { REDUCED_MOTION_QUERY, useMediaQuery } from '@/controllers/useMediaQuery'
import { usePointerTilt, type TiltTarget } from '@/controllers/usePointerTilt'
import styles from './Logo3D.module.css'

/**
 * Trocável: qualquer SVG de formas preenchidas funciona. Formas vermelhas viram o acrílico
 * vermelho (com a gema no centro delas); as demais, o nome perolado.
 */
const LOGO_URL = '/brand/meridional-stacked.svg'
/** Maior lado da logo na cena (unidades do three): ~85% do canvas */
const WORLD_SIZE = 3.45
const DEG = Math.PI / 180
/** Pose estática para quem pediu menos movimento: de lado, para a espessura aparecer */
const STATIC_POSE = { x: 6 * DEG, y: -20 * DEG }

/* ---------- Geometria ---------- */

interface Piece {
  geometry: THREE.ExtrudeGeometry
  /** estrela (acrílico vermelho) ou nome (perolado) */
  accent: boolean
}

interface Logo {
  pieces: Piece[]
  scale: number
  center: THREE.Vector3
  /** centro da estrela, frente dela e largura do braço, já em unidades do mundo */
  star: THREE.Vector3
  frontZ: number
  arm: number
}

/** Largura média dos braços: para formas finas, área ≈ perímetro/2 × largura */
function armWidth(shapes: THREE.Shape[]): number {
  let area = 0
  let perimeter = 0
  for (const s of shapes) {
    const rings = [s.getPoints(), ...s.holes.map((h) => h.getPoints())]
    rings.forEach((ring, i) => {
      area += Math.abs(THREE.ShapeUtils.area(ring)) * (i === 0 ? 1 : -1)
      for (let j = 0; j < ring.length; j++) perimeter += ring[j].distanceTo(ring[(j + 1) % ring.length])
    })
  }
  return perimeter ? (2 * area) / perimeter : 1
}

/** Extrusão funda com chanfro largo, proporcional à espessura do traço de cada peça */
function extrude(shapes: THREE.Shape[], w: number) {
  // grupo 0 da geometria = frente/fundo, grupo 1 = laterais e chanfro (material mais escuro)
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    // os braços não engrossam além de 1,35× sem fundir os traços, então a espessura vem da extrusão
    depth: w * 0.9,
    bevelEnabled: true,
    bevelThickness: w * 0.25,
    bevelSize: w * 0.18,
    bevelSegments: 10,
    curveSegments: 16,
  })
  geometry.computeBoundingBox()
  return geometry
}

function buildLogo(data: SVGResult): Logo {
  const groups = [true, false].map((accent) => ({
    accent,
    shapes: data.paths.filter((p) => p.color.r - p.color.g > 0.3 === accent).flatMap((p) => p.toShapes()),
  }))
  const starW = armWidth(groups[0].shapes)
  const pieces: Piece[] = groups
    .filter((g) => g.shapes.length)
    .map(({ accent, shapes }) => ({
      accent,
      geometry: extrude(shapes, armWidth(shapes)),
    }))

  const box = new THREE.Box3()
  const starBox = new THREE.Box3()
  for (const p of pieces) {
    box.union(p.geometry.boundingBox!)
    if (p.accent) starBox.union(p.geometry.boundingBox!)
  }
  const ref = starBox.isEmpty() ? box : starBox
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const scale = WORLD_SIZE / Math.max(size.x, size.y)
  const sc = ref.getCenter(new THREE.Vector3())
  // Y do SVG cresce para baixo: inverte
  const star = new THREE.Vector3((sc.x - center.x) * scale, -(sc.y - center.y) * scale, 0)
  return {
    pieces,
    scale,
    center,
    star,
    frontZ: (ref.max.z - center.z) * scale,
    arm: starW * scale,
  }
}

/* ---------- Flare do centro (textura gerada em canvas) ---------- */

function makeFlareTexture(): THREE.CanvasTexture {
  const size = 512
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const mid = size / 2

  const halo = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid)
  halo.addColorStop(0, 'rgba(255,235,235,1)')
  halo.addColorStop(0.06, 'rgba(255,90,96,0.8)')
  halo.addColorStop(0.22, 'rgba(226,34,43,0.22)')
  halo.addColorStop(1, 'rgba(226,34,43,0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, size, size)

  // 4 raios finos em cruz, mais fortes no centro
  ctx.globalCompositeOperation = 'lighter'
  for (const vertical of [false, true]) {
    const g = vertical ? ctx.createLinearGradient(0, 0, 0, size) : ctx.createLinearGradient(0, 0, size, 0)
    g.addColorStop(0, 'rgba(255,120,120,0)')
    g.addColorStop(0.5, 'rgba(255,240,240,0.95)')
    g.addColorStop(1, 'rgba(255,120,120,0)')
    ctx.fillStyle = g
    if (vertical) ctx.fillRect(mid - 1.25, 0, 2.5, size)
    else ctx.fillRect(0, mid - 1.25, size, 2.5)
  }

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/* ---------- Cena ---------- */

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Mola da entrada: um pouco subamortecida, para o emblema passar do ponto e "pousar" */
const SPRING = { k: 42, c: 7.5 }
/** A cada SWEEP_EVERY segundos, uma faixa de luz atravessa o chanfro em SWEEP_TIME segundos */
const SWEEP_EVERY = 6
const SWEEP_TIME = 1.3
/** Giro máximo somando arrasto, idle e mouse */
const MAX_TURN = 55 * DEG

interface SceneProps {
  tilt: RefObject<TiltTarget>
  reduce: boolean
  /** segundos até a entrada, contados do carregamento da página */
  delay: number
  onReady: () => void
}

function Scene({ tilt, reduce, delay, onReady }: SceneProps) {
  const data = useLoader(SVGLoader, LOGO_URL)
  const logo = useMemo(() => buildLogo(data), [data])
  const flare = useMemo(() => makeFlareTexture(), [])

  useEffect(
    () => () => {
      logo.pieces.forEach((p) => p.geometry.dispose())
      flare.dispose()
    },
    [logo, flare],
  )
  useEffect(() => onReady(), [onReady])

  const group = useRef<THREE.Group>(null)
  /** filho direto do PresentationControls: o pai dele carrega a rotação do arrasto */
  const dragRoot = useRef<THREE.Group>(null)
  const gem = useRef<THREE.Mesh>(null)
  const glow = useRef<THREE.Sprite>(null)
  const keyStrip = useRef<THREE.Mesh>(null)
  const sweepStrip = useRef<THREE.Mesh>(null)
  const materials = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  const setMaterial = (i: number) => (m: THREE.MeshPhysicalMaterial | null) => {
    materials.current[i] = m
  }

  const sim = useRef({
    t: 0,
    start: delay,
    angle: Math.PI,
    velocity: 0,
    tiltX: 0,
    tiltY: 0,
  })
  // a entrada conta a partir do carregamento da página, para casar com o título
  useEffect(() => {
    sim.current.start = Math.max(0, delay - performance.now() / 1000)
  }, [delay])

  /* Ambiente de faixas de luz numa cena à parte, capturado por uma CubeCamera. Só é refeito quando
     uma faixa se move (varredura, mouse): refazer a cada quadro custa a captura + o PMREM na GPU. */
  const gl = useThree((st) => st.gl)
  const scene = useThree((st) => st.scene)
  const camera = useThree((st) => st.camera)
  const invalidate = useThree((st) => st.invalidate)
  const [envScene] = useState(() => new THREE.Scene())
  const envTarget = useMemo(() => {
    const target = new THREE.WebGLCubeRenderTarget(256)
    target.texture.type = THREE.HalfFloatType
    return target
  }, [])
  useEffect(() => () => envTarget.dispose(), [envTarget])
  const cubeCamera = useRef<THREE.CubeCamera>(null)
  const envState = useRef({ dirty: true, keyX: 0, keyZ: 0, sweeping: false })
  const updateEnv = (renderer: THREE.WebGLRenderer) => {
    if (!cubeCamera.current) return
    const autoClear = renderer.autoClear
    renderer.autoClear = true
    cubeCamera.current.update(renderer, envScene)
    renderer.autoClear = autoClear
    envState.current.dirty = false
  }

  /* Shaders compilados em paralelo antes de mostrar a logo: compilar no primeiro quadro trava a
     página (às vezes já com o hero fora da tela). O compile do three só vê objetos visíveis. */
  const compiled = useRef(false)
  useLayoutEffect(() => {
    const g = group.current
    if (!g) return
    let cancelled = false
    const show = () => {
      if (cancelled) return
      compiled.current = true
      // a entrada não começa antes de a logo existir na tela
      sim.current.start = Math.max(sim.current.start, sim.current.t)
      invalidate()
    }
    updateEnv(gl)
    g.visible = true
    try {
      gl.compileAsync(scene, camera).then(show, show)
    } catch {
      show()
    }
    g.visible = false
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uma vez por logo carregada
  }, [logo, gl, scene, camera, invalidate])

  useFrame((state, rawDelta) => {
    const g = group.current
    if (!g) return
    g.visible = compiled.current
    if (!compiled.current) return
    const dt = Math.min(rawDelta, 1 / 30)
    const s = sim.current
    s.t += dt
    const since = s.t - s.start

    // 1. Entrada: gira 180° em Y e pousa de frente com mola; o brilho acende logo depois
    let appear = 1
    let glowOn = 1
    let idleOn = 1
    if (reduce) {
      s.angle = 0
    } else if (since < 0) {
      appear = glowOn = idleOn = 0
    } else {
      const acc = -SPRING.k * s.angle - SPRING.c * s.velocity
      s.velocity += acc * dt
      s.angle += s.velocity * dt
      appear = easeOutCubic(clamp01(since / 0.5))
      glowOn = easeOutCubic(clamp01((since - 0.6) / 0.7))
      idleOn = easeInOut(clamp01((since - 1) / 1.5))
    }
    g.scale.setScalar(0.72 + 0.28 * appear)

    // só a opacidade muda: trocar `transparent` recompilaria os shaders no meio da entrada
    for (const m of materials.current) if (m) m.opacity = appear

    // 2. Idle: ±25° em Y, para a espessura aparecer
    const idle = reduce ? 0 : Math.sin(s.t * 0.42) * 25 * DEG * idleOn

    // 3. Mouse (até 22°), amortecido
    s.tiltX = THREE.MathUtils.damp(s.tiltX, tilt.current.x, 3.5, dt)
    s.tiltY = THREE.MathUtils.damp(s.tiltY, tilt.current.y, 3.5, dt)

    // arrasto + idle + mouse: o total não passa de MAX_TURN, senão a logo fica de perfil e o nome
    // aparece espelhado. A entrada (180°) fica de fora.
    const drag = dragRoot.current?.parent?.rotation
    const limit = (v: number, outer = 0) => THREE.MathUtils.clamp(v, -MAX_TURN - outer, MAX_TURN - outer)
    g.rotation.y = reduce ? STATIC_POSE.y : s.angle + limit(idle + s.tiltY, drag?.y)
    g.rotation.x = reduce ? STATIC_POSE.x : limit(s.tiltX, drag?.x)

    // faixa de luz principal acompanha levemente o mouse
    const env = envState.current
    if (keyStrip.current) {
      const kx = s.tiltY * 4
      const kz = 1.5 - s.tiltX * 3
      keyStrip.current.position.x = kx
      keyStrip.current.position.z = kz
      if (Math.abs(kx - env.keyX) + Math.abs(kz - env.keyZ) > 0.02) {
        env.keyX = kx
        env.keyZ = kz
        env.dirty = true
      }
    }

    // 4. A cada ~6s, uma faixa varre o chanfro da esquerda para a direita
    if (sweepStrip.current) {
      const phase = (s.t % SWEEP_EVERY) / SWEEP_TIME
      const on = !reduce && since > 2 && phase < 1
      if (on || env.sweeping) env.dirty = true // inclui o quadro em que ela some
      env.sweeping = on
      sweepStrip.current.visible = on
      if (on) sweepStrip.current.position.x = -7 + easeInOut(phase) * 14
    }
    if (env.dirty) updateEnv(state.gl)

    // gema central gira devagar; o flare pulsa
    if (gem.current && !reduce) gem.current.rotation.y += dt * 0.6
    if (glow.current) {
      const pulse = reduce ? 1 : 1 + Math.sin(s.t * 1.5) * 0.07
      glow.current.scale.setScalar(WORLD_SIZE * 0.8 * pulse * (0.4 + 0.6 * glowOn))
      ;(glow.current.material as THREE.SpriteMaterial).opacity =
        (reduce ? 0.75 : 0.68 + Math.sin(s.t * 1.5) * 0.12) * glowOn
    }
  })

  const { pieces, scale, center, star, frontZ, arm } = logo
  const gemRadius = arm * 1.15

  return (
    <>
      {/* Ambiente local feito de faixas de luz (sem HDR): são elas que desenham os reflexos */}
      {createPortal(
        <>
          <Lightformer
            ref={keyStrip}
            form="rect"
            intensity={3}
            position={[0, 4, 1.5]}
            rotation-x={Math.PI / 2}
            scale={[12, 1.1, 1]}
          />
          <Lightformer form="rect" intensity={2} position={[5, 0.5, 1]} rotation-y={-Math.PI / 2} scale={[1, 9, 1]} />
          <Lightformer form="rect" intensity={4} color="#7fa2ff" position={[0, 0, -5]} scale={[10, 3, 1]} />
          {/* luz suave de frente, fora do eixo da câmera: ilumina sem refletir em cheio na face (que lavaria o vermelho) */}
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[-4, -3.5, 5]}
            rotation={[0.5, -0.6, 0]}
            scale={[5, 4, 1]}
          />
          <Lightformer
            ref={sweepStrip}
            form="rect"
            intensity={7}
            position={[-7, 0, 4]}
            rotation-z={0.35}
            scale={[0.7, 12, 1]}
          />
          <cubeCamera ref={cubeCamera} args={[0.1, 100, envTarget]} />
        </>,
        envScene,
      )}
      <primitive object={envTarget.texture} attach="environment" />

      <PresentationControls
        enabled={!reduce}
        global={false}
        cursor
        snap
        speed={1.4}
        polar={[-Math.PI / 4, Math.PI / 4]}
        azimuth={[-Math.PI / 4, Math.PI / 4]}
      >
        <group ref={dragRoot}>
          <Float
            enabled={!reduce}
            speed={1.3}
            rotationIntensity={0.3}
            floatIntensity={0.6}
            floatingRange={[-0.06, 0.06]}
          >
            <group ref={group}>
              {/* área de arrasto: invisível, cobre o emblema inteiro (os braços sozinhos são finos) */}
              <mesh>
                <planeGeometry args={[WORLD_SIZE, WORLD_SIZE]} />
                <meshBasicMaterial colorWrite={false} depthWrite={false} />
              </mesh>

              {/* SVG → mundo: centraliza, normaliza e inverte o Y */}
              {pieces.map((p, i) => (
                <mesh
                  key={i}
                  geometry={p.geometry}
                  scale={[scale, -scale, scale]}
                  position={[-center.x * scale, center.y * scale, -center.z * scale]}
                >
                  {p.accent ? (
                    <>
                      {/* acrílico vermelho envernizado */}
                      <meshPhysicalMaterial
                        attach="material-0"
                        ref={setMaterial(i * 2)}
                        color="#c8141d"
                        roughness={0.18}
                        metalness={0.1}
                        clearcoat={1}
                        clearcoatRoughness={0.05}
                        emissive="#e2222b"
                        emissiveIntensity={0.08}
                        envMapIntensity={1}
                        transparent
                      />
                      {/* laterais e chanfro mais escuros: contraste entre a frente e a espessura */}
                      <meshPhysicalMaterial
                        attach="material-1"
                        ref={setMaterial(i * 2 + 1)}
                        color="#5e070c"
                        roughness={0.2}
                        metalness={0.1}
                        clearcoat={1}
                        clearcoatRoughness={0.06}
                        envMapIntensity={1}
                        transparent
                      />
                    </>
                  ) : (
                    <>
                      {/* nome: branco perolado */}
                      <meshPhysicalMaterial
                        attach="material-0"
                        ref={setMaterial(i * 2)}
                        color="#f2f4f9"
                        // um pouco de emissão: num ambiente quase todo escuro o branco refletiria cinza
                        emissive="#d9dee8"
                        emissiveIntensity={0.55}
                        roughness={0.3}
                        metalness={0}
                        clearcoat={1}
                        clearcoatRoughness={0.08}
                        transparent
                      />
                      <meshPhysicalMaterial
                        attach="material-1"
                        ref={setMaterial(i * 2 + 1)}
                        color="#7c8597"
                        roughness={0.25}
                        metalness={0.5}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                        transparent
                      />
                    </>
                  )}
                </mesh>
              ))}

              {/* ponto central: losango facetado à frente, como uma gema acesa */}
              <mesh ref={gem} position={[star.x, star.y, frontZ + gemRadius * 0.35]} scale={[1, 1.3, 0.6]}>
                <octahedronGeometry args={[gemRadius, 0]} />
                <meshPhysicalMaterial
                  ref={setMaterial(pieces.length * 2)}
                  color="#ff3d47"
                  emissive="#e2222b"
                  emissiveIntensity={0.45}
                  roughness={0.08}
                  metalness={0.2}
                  clearcoat={1}
                  clearcoatRoughness={0.03}
                  flatShading
                  transparent
                />
              </mesh>

              <sprite ref={glow} position={[star.x, star.y, frontZ + gemRadius]}>
                <spriteMaterial
                  map={flare}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                  transparent
                  color="#ff5058"
                />
              </sprite>
            </group>
          </Float>
        </group>
      </PresentationControls>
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
 * Logo do Meridional como objeto 3D (WebGL): estrela extrudada com chanfro em acrílico vermelho
 * envernizado, nome perolado embaixo, reflexos de faixas de luz locais e uma gema acesa no centro. Arrastável (volta
 * sozinho ao soltar). Só renderiza com o hero na tela e a aba visível; com movimento reduzido fica
 * numa pose estática.
 */
export default function Logo3D({ areaRef, delay = 0, className }: Logo3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const active = useInViewport(wrapRef, '80px')
  const reduce = useMediaQuery(REDUCED_MOTION_QUERY)
  const tilt = usePointerTilt(areaRef, 22)
  const [ready, setReady] = useState(false)
  const onReady = useMemo(() => () => setReady(true), [])

  return (
    <div ref={wrapRef} className={`${styles.wrap} ${className ?? ''}`} aria-hidden="true">
      {/* Logo estática até o 3D ficar pronto */}
      <img className={styles.fallback} data-hidden={ready} src={LOGO_URL} alt="" />
      <Canvas
        className={styles.canvas}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.NeutralToneMapping,
        }}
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
