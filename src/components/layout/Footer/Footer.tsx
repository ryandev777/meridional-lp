import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUp, Mail, MapPin, Pause, Phone, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { company, navLinks } from '@/models/company.model'
import { useInViewport } from '@/controllers/useInViewport'
import { REDUCED_MOTION_QUERY } from '@/controllers/useMediaQuery'
import { defaultWhatsappMessage, whatsappLink } from '@/services/whatsapp.service'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/icons/BrandIcons'
import BrandStar from '@/components/ui/BrandStar/BrandStar'
import Button from '@/components/ui/Button/Button'
import Logo from '@/components/ui/Logo/Logo'
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()
const KINETIC = 'CONVENÇÕES'.split('')

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const markY = useTransform(scrollYProgress, [0, 1], ['18%', '0%'])
  const markRotate = useTransform(scrollYProgress, [0, 1], [-12, 0])

  // coluna de letras em loop: para fora da tela, com a aba oculta ou pelo botão
  const kineticRef = useRef<HTMLDivElement>(null)
  const kineticVisible = useInViewport(kineticRef)
  const [kineticPaused, setKineticPaused] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY).matches)
  const kineticRunning = kineticVisible && !kineticPaused

  return (
    <footer id="contato" ref={ref} className={styles.footer}>
      <motion.div className={styles.watermark} style={{ y: markY, rotate: markRotate }} aria-hidden="true">
        <BrandStar size="100%" strokeWidth={9} />
      </motion.div>

      <div ref={kineticRef} className={styles.kinetic} data-running={kineticRunning} aria-hidden="true">
        <div className={styles.kineticTrack}>
          {[...KINETIC, ...KINETIC].map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.kineticToggle}
        onClick={() => setKineticPaused((p) => !p)}
        aria-label={kineticPaused ? 'Retomar animação das letras' : 'Pausar animação das letras'}
      >
        {kineticPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
      </button>

      <div className={`container ${styles.cta}`}>
        <SectionLabel tone="dark">Vamos marcar?</SectionLabel>
        <h2 className={styles.ctaTitle}>
          Pronto para reservar a <em>data</em> do seu evento?
        </h2>
        <p className={styles.ctaText}>
          As melhores datas costumam ser reservadas com antecedência. Fale com a nossa equipe e garanta a sala certa.
        </p>
        <div className={styles.ctaButtons}>
          <Button
            href={whatsappLink(defaultWhatsappMessage)}
            variant="whatsapp"
            size="lg"
            icon={<WhatsAppIcon size={18} />}
          >
            Falar no WhatsApp
          </Button>
          <Button href="#proposta" variant="outline-light" size="lg">
            Pedir proposta
          </Button>
        </div>
      </div>

      <div className={`container ${styles.cols}`}>
        <div className={styles.brand}>
          <Logo size="lg" />
          <p>{company.tagline}</p>
          <div className={styles.social}>
            <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h2>Contato</h2>
          {company.phones.map((p) => (
            <a key={p.href} href={p.href} className={styles.iconLink}>
              <Phone size={16} aria-hidden="true" />
              {p.label}
            </a>
          ))}
          <a href={`mailto:${company.email}`} className={styles.iconLink}>
            <Mail size={16} aria-hidden="true" />
            {company.email}
          </a>
          <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
            <MapPin size={16} aria-hidden="true" />
            <span>
              {company.address}
              <span className={styles.mapHint}>Ver no mapa</span>
            </span>
          </a>
        </div>

        <nav aria-label="Rodapé" className={styles.col}>
          <h2>Navegação</h2>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#proposta">Pedir proposta</a>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {YEAR} {company.name}. Todos os direitos reservados.
        </p>
        <a href="#topo" className={styles.top}>
          Voltar ao topo <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
