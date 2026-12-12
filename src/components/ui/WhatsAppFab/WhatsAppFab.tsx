import { AnimatePresence, motion } from 'motion/react'
import { useScrolled } from '@/controllers/useScrolled'
import { defaultWhatsappMessage, whatsappLink } from '@/services/whatsapp.service'
import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import styles from './WhatsAppFab.module.css'

/** Botão flutuante — aparece depois que o visitante sai do topo da página. */
export default function WhatsAppFab() {
  const visible = useScrolled(600)

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          className={styles.fab}
          href={whatsappLink(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        >
          <WhatsAppIcon size={28} />
          <span className={styles.label}>Fale conosco</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
