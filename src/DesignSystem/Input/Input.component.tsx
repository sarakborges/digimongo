import type { InputHTMLAttributes } from 'react'

import './Input.style.css'

type InputProps = {
  id: string
  label: string
} & InputHTMLAttributes<HTMLInputElement>

export function Input({ id, label, className, ...rest }: InputProps) {
  return (
    <div className="input-field">
      <label className="input-field-label" htmlFor={id}>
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
