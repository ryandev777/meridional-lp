import { Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/models/company.model'
import LeadForm from '@/components/ui/LeadForm/LeadForm'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contato" className={styles.section} aria-labelledby="contato-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <h2 id="contato-title" className={styles.title}>
            Vamos planejar seu evento?
          </h2>
          <p className={styles.text}>
            Conte o formato, a data e quantas pessoas você espera. A nossa equipe responde com uma proposta sob
            medida para a sua empresa.
          </p>

          <ul className={styles.channels}>
            <li>
              <Phone size={20} aria-hidden="true" />
              <div>
                <span className={styles.channelLabel}>Telefones</span>
                {company.phones.map((p) => (
                  <a key={p.href} href={p.href}>
                    {p.label}
                  </a>
                ))}
              </div>
            </li>
            <li>
              <MapPin size={20} aria-hidden="true" />
              <div>
                <span className={styles.channelLabel}>Endereço</span>
                <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {company.address}
                </a>
              </div>
            </li>
            <li>
              <Mail size={20} aria-hidden="true" />
              <div>
                <span className={styles.channelLabel}>E-mail</span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </li>
          </ul>

          <div className={styles.map}>
            <iframe
              title="Mapa: Meridional Convenções Center na Av. Santos Dumont, 779"
              src={company.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className={styles.formCol}>
          <LeadForm
            variant="full"
            title="Solicite sua proposta"
            description="Preencha os dados e enviamos tudo direto para o nosso WhatsApp."
          />
        </div>
      </div>
    </section>
  )
}
