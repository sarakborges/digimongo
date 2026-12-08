import type { InputHTMLAttributes } from 'react'

import './Input.style.css'

type InputProps = {
  id: string
  label: string
  hideLabel?: boolean
} & InputHTMLAttributes<HTMLInputElement>

export function Input({
  id,
  label,
  hideLabel = false,
  className,
  ...rest
}: InputProps) {
  return (
    <div className="input-field">
      <label
        className={
          hideLabel
            ? 'input-field-label input-field-label-hidden'
            : 'input-field-label'
        }
        htmlFor={id}
      >
        {label}
      </label>

      <input
        id={id}
        className={['input-field-control', className].filter(Boolean).join(' ')}
        {...rest}
      />
    </div>
  )
}
