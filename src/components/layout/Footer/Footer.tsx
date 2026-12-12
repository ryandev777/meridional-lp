import { company, navLinks } from '@/models/company.model'
import { defaultWhatsappMessage, whatsappLink } from '@/services/whatsapp.service'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/icons/BrandIcons'
import Logo from '@/components/ui/Logo/Logo'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <Logo size="lg" />
          <p>{company.tagline}</p>
        </div>

        <nav aria-label="Rodapé" className={styles.col}>
          <h2>Navegação</h2>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.col}>
          <h2>Contato</h2>
          {company.phones.map((p) => (
            <a key={p.href} href={p.href}>
              {p.label}
            </a>
          ))}
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer">
            Av. Santos Dumont, 779 – Aldeota
          </a>
        </div>

        <div className={styles.col}>
          <h2>Redes sociais</h2>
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
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {company.name}. Todos os direitos reservados.
        </p>
        <a href="#topo">Voltar ao topo</a>
      </div>
    </footer>
  )
}
