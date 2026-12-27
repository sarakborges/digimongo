import type { InputProps } from '@/DesignSystem/Input/Input.type'

import '@/DesignSystem/Input/Input.style.css'
import '@/DesignSystem/Input/InputVariants.style.css'

export function Input({
  id,
  label,
  hideLabel = false,
  icon,
  trailing,
  grow = false,
  variant = 'default',
  ...rest
}: InputProps) {
  return (
    <div
      className="input-field"
      data-has-icon={icon ? 'true' : undefined}
      data-has-trailing={trailing ? 'true' : undefined}
      data-grow={grow ? 'true' : undefined}
      data-input-variant={variant === 'default' ? undefined : variant}
    >
      {icon && <span className="input-field-icon">{icon}</span>}
      <label
        className="input-field-label"
        data-hidden={hideLabel ? 'true' : undefined}
        htmlFor={id}
      >
        {label}
      </label>
      <input id={id} className="input-field-control" {...rest} />
      {trailing && <span className="input-field-trailing">{trailing}</span>}
    </div>
  )
}
