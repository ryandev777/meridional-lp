import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type Variant = 'primary' | 'outline-light' | 'outline-dark' | 'whatsapp'
type Size = 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  block?: boolean
  icon?: ReactNode
  children: ReactNode
  className?: string
}

type AsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

export default function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', block, icon, children, className, ...rest } = props
  const cls = [styles.button, styles[variant], styles[size], block && styles.block, className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </>
  )

  if ('href' in rest && rest.href !== undefined) {
    const external = rest.href.startsWith('http')
    return (
      <a
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    )
  }

  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  )
}
