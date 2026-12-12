import { AnimatePresence, motion } from 'motion/react'
import { visibleStructureNodes as nodes } from '@/models/structure.model'
import { useAutoplay } from '@/controllers/useAutoplay'
import AutoplayControls from '@/components/ui/AutoplayControls/AutoplayControls'
import Button from '@/components/ui/Button/Button'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import StructureDiagram from '@/components/ui/StructureDiagram/StructureDiagram'
import WindowFrame from '@/components/ui/WindowFrame/WindowFrame'
import styles from './Structure.module.css'

const labels = nodes.map((n) => n.label)

export default function Structure() {
  const { ref, index, setIndex, progress, paused, togglePaused, running, handlers } = useAutoplay<HTMLDivElement>({
    count: nodes.length,
    duration: 2600,
  })
  const node = nodes[index]

  return (
    <section id="estrutura" className={styles.section} aria-labelledby="estrutura-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <SectionLabel>Estrutura</SectionLabel>
          <h2 id="estrutura-title" className={styles.title}>
            Tudo em volta da sala já está <em>resolvido</em>
          </h2>
          <p className={styles.text}>
            Você cuida do conteúdo do evento. O espaço climatizado, a equipe de apoio e o atendimento do primeiro contato
            até o dia do evento ficam com a gente, num endereço fácil de chegar na Aldeota.
          </p>
          <Button href="#proposta" size="lg">
            Pedir proposta
          </Button>
        </div>

        <div ref={ref} className={styles.monitorWrap} {...handlers}>
          <WindowFrame title="meridional · estrutura do evento" className={styles.monitor}>
            <div className={styles.screen}>
              <StructureDiagram nodes={nodes} index={index} progress={progress} running={running} />

              <div className={styles.caption} aria-live={running ? 'off' : 'polite'}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={node.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <strong>{node.label}.</strong> {node.text}
                  </motion.p>
                </AnimatePresence>
              </div>

              <AutoplayControls
                labels={labels}
                index={index}
                progress={progress}
                paused={paused}
                onToggle={togglePaused}
                onSelect={setIndex}
                subject="itens da estrutura"
              />
            </div>
          </WindowFrame>
        </div>
      </div>
    </section>
  )
}
