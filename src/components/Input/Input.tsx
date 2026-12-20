
import { useId } from 'react';
import './Input.css';

export interface InputProps {
  id?: string;
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
  name?: string;
}

export function Input({
  id,
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  disabled = false,
  required = false,
  error,
  helperText,
  name,
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;

  const description = error || helperText;

  return (
    <div className="input-container">
      {label && (
        <label htmlFor={inputId}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={description ? descriptionId : undefined}
      />

      {description && (
        <p
          id={descriptionId}
          className={error ? 'input-error' : 'input-helper'}
        >
          {description}
        </p>
      )}
    </div>
  );
}
