import styles from './Logo.module.css'

interface LogoProps {
  tone?: 'light' | 'dark'
}

/** Marca: um globo com o meridiano em vermelho + nome em condensada */
export default function Logo({ tone = 'light' }: LogoProps) {
  return (
    <a href="#topo" className={`${styles.logo} ${styles[tone]}`} aria-label="Meridional Convenções Center — início">
      <svg className={styles.mark} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.35" />
        <ellipse cx="20" cy="20" rx="7.5" ry="17" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.35" />
        <path d="M20 3v34" stroke="var(--red)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="20" cy="20" r="3" fill="var(--red)" />
      </svg>
      <span className={styles.text}>
        <span className={styles.name}>Meridional</span>
        <span className={styles.sub}>Convenções Center</span>
      </span>
    </a>
  )
}
