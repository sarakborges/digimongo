import type { ButtonHTMLAttributes, FC } from 'react'

import './Button.style.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'violet'
  size?: 'default' | 'control'
  small?: boolean
}

export const Button: FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'default',
  small = false,
  ...rest
}) => (
  <button
    className={[
      'button',
      variant === 'secondary' && 'button-secondary',
      variant === 'ghost' && 'button-ghost',
      variant === 'violet' && 'button-violet',
      size === 'control' && 'button-control',
      small && size === 'control' && 'button-control-small',
      className
    ]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    {children}
  </button>
)
