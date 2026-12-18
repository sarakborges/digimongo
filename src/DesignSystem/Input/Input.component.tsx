import type { InputHTMLAttributes, ReactNode } from 'react'

import './Input.style.css'

type InputProps = {
  id: string
  label: string
  hideLabel?: boolean
  icon?: ReactNode
  trailing?: ReactNode
} & InputHTMLAttributes<HTMLInputElement>

export function Input({
  id,
  label,
  hideLabel = false,
  icon,
  trailing,
  className,
  ...rest
}: InputProps) {
  const fieldClassName = [
    'input-field',
    icon && 'input-field-has-icon',
    trailing && 'input-field-has-trailing'
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={fieldClassName}>
      {icon && <span className="input-field-icon">{icon}</span>}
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
      {trailing && (
        <span className="input-field-trailing">{trailing}</span>
      )}
    </div>
  )
}
