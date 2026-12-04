import type { InputHTMLAttributes } from 'react'

import './Input.style.css'

type InputProps = {
  id: string
  label: string
} & InputHTMLAttributes<HTMLInputElement>

export function Input({ id, label, className, ...rest }: InputProps) {
  return (
    <div className="input-field">
      <label className="input-field__label" htmlFor={id}>
        {label}
      </label>

      <input
        id={id}
        className={['input-field__control', className].filter(Boolean).join(' ')}
        {...rest}
      />
    </div>
  )
}
