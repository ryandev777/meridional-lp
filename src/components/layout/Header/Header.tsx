import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { company, navLinks, navSectionIds } from '@/models/company.model'
import { useScrolled } from '@/controllers/useScrolled'
import { useActiveSection } from '@/controllers/useActiveSection'
import { defaultWhatsappMessage, whatsappLink } from '@/services/whatsapp.service'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import Logo from '@/components/ui/Logo/Logo'
import Button from '@/components/ui/Button/Button'
import styles from './Header.module.css'

export default function Header() {
  const scrolled = useScrolled()
  const active = useActiveSection(navSectionIds)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav className={styles.nav} aria-label="Principal">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <a
                key={l.href}
                href={l.href}
                className={isActive ? styles.active : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {l.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className={styles.underline}
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className={styles.actions}>
          <a className={styles.phone} href={company.phones[1].href}>
            {company.phones[1].label}
          </a>
          <Button href="#proposta">Pedir proposta</Button>
        </div>

        <button
          className={styles.burger}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <motion.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className={styles.mobile}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menu móvel">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className={styles.mobileFoot}>
              <Button href="#proposta" size="lg" block onClick={() => setOpen(false)}>
                Pedir proposta
              </Button>
              <Button
                href={whatsappLink(defaultWhatsappMessage)}
                variant="whatsapp"
                size="lg"
                block
                icon={<WhatsAppIcon size={20} />}
              >
                Fale no WhatsApp
              </Button>
              <a href={company.phones[0].href}>{company.phones[0].label}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
