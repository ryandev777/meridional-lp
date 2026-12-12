import type { SVGProps } from 'react'

/**
 * Estrela da logo do Meridional, redesenhada em vetor a partir da logo oficial
 * (4 traços com simetria de 180°). Herda a cor de `color` (currentColor).
 */
const STAR_PATHS = [
  'M57 16 106 66 154 16 151 64 166 64',
  'M155 198 106 148 58 198 61 150 46 150',
  'M61 45 61 64 15 58 67 108 16 159',
  'M151 169 151 150 197 156 145 106 196 55',
] as const

interface BrandStarProps extends SVGProps<SVGSVGElement> {
  size?: number | string
  strokeWidth?: number
}

export default function BrandStar({ size = 48, strokeWidth = 10, ...props }: BrandStarProps) {
  return (
    <svg
      viewBox="0 0 212 214"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {STAR_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
