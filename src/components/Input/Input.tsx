
import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import './Input.css'

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function Input({
  label,
  error,
  id,
  required,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="acl-input-group">
      <label className="acl-input-label" htmlFor={inputId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      <input
        {...props}
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="acl-input"
      />

      {error && (
        <p id={errorId} className="acl-input-error">
          {error}
        </p>
      )}
    </div>
  )
}
