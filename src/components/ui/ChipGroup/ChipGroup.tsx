import type { ChangeEvent } from 'react'
import styles from './ChipGroup.module.css'

interface ChipOption {
  value: string
  label: string
}

interface ChipGroupProps {
  legend: string
  name: string
  options: ChipOption[]
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  optional?: boolean
}

/** Grupo de radio buttons de verdade, com cara de chips. Setas do teclado trocam a opção. */
export default function ChipGroup({ legend, name, options, value, onChange, optional }: ChipGroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>
        {legend}
        {optional && <span className={styles.optional}> (opcional)</span>}
      </legend>
      <div className={styles.chips}>
        {options.map((o) => (
          <label key={o.value} className={styles.chip}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={onChange} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
