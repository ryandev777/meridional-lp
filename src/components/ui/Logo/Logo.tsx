import styles from './Logo.module.css'

interface LogoProps {
  size?: 'md' | 'lg'
}

/** Logo oficial do Meridional Center (PNG com fundo transparente, para fundos escuros) */
export default function Logo({ size = 'md' }: LogoProps) {
  return (
    <a href="#topo" className={`${styles.logo} ${styles[size]}`} aria-label="Meridional Convenções Center — início">
      <img src="/imgs/logo-meridional.png" alt="Meridional Center" width={652} height={371} decoding="async" />
    </a>
  )
}
