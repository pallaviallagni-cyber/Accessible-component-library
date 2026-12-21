
import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'
import './Checkbox.css'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export function Checkbox({
  label,
  id,
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId

  return (
    <div className="acl-checkbox-group">
      <input
        {...props}
        id={checkboxId}
        type="checkbox"
        className="acl-checkbox"
      />

      <label htmlFor={checkboxId}>
        {label}
      </label>
    </div>
  )
}
