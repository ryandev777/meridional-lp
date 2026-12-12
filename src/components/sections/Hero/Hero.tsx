import { motion } from 'motion/react'
import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { hasWebGL } from '@/services/webgl.service'
import Button from '@/components/ui/Button/Button'
import ParticleField from '@/components/ui/ParticleField/ParticleField'
import styles from './Hero.module.css'

const ease = [0.22, 1, 0.36, 1] as const

/* three.js vai num chunk separado, carregado só quando o hero monta */
const Logo3D = lazy(() => import('@/components/ui/Logo3D/Logo3D'))

const headline: ReactNode[] = [
  'O endereço certo',
  <>
    para o seu <em>próximo</em>
  </>,
  'evento.',
]

/* Sequência de entrada (s): fio → linhas do título → texto → CTAs → objeto */
const T = { rule: 0.1, lines: 0.3, lineStep: 0.12, text: 0.8, ctas: 0.95, object: 1.1 }

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section id="topo" ref={ref} className={styles.hero} aria-labelledby="hero-title">
      <ParticleField />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <motion.span
            className={styles.rule}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease, delay: T.rule }}
          />

          <h1 id="hero-title" className={styles.title}>
            {headline.map((line, i) => (
              <span key={i} className={styles.lineMask}>
                <motion.span
                  className={styles.line}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease, delay: T.lines + i * T.lineStep }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className={styles.lead}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: T.text }}
          >
            Oito salas na Aldeota, de 25 a 350 pessoas. Para treinamentos, workshops, palestras ou convenções,
            garanta a data com antecedência e receba seus convidados no espaço certo.
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: T.ctas }}
          >
            <Button href="#proposta" size="lg">
              Pedir proposta
            </Button>
            <Button href="#salas" variant="outline-light" size="lg">
              Ver as salas
            </Button>
          </motion.div>
        </div>

        <div className={styles.object}>
          {hasWebGL() ? (
            <Suspense fallback={<StaticLogo />}>
              <Logo3D areaRef={ref} delay={T.object} />
            </Suspense>
          ) : (
            <StaticLogo />
          )}
        </div>
      </div>
    </section>
  )
}

/** Logo oficial parada: enquanto o 3D carrega e quando não há WebGL */
function StaticLogo() {
  return (
    <div className={styles.staticLogo} aria-hidden="true">
      <img src="/imgs/logo-meridional.png" alt="" width={652} height={371} />
    </div>
  )
}
