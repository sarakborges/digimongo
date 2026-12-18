import type { ButtonHTMLAttributes, FC } from 'react'

import './Button.style.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'violet'
  size?: 'default' | 'control'
}

export const Button: FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'default',
  ...rest
}) => (
  <button
    className={[
      'button',
      variant === 'secondary' && 'button-secondary',
      variant === 'ghost' && 'button-ghost',
      variant === 'violet' && 'button-violet',
      size === 'control' && 'button-control',
      className
    ]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    {children}
  </button>
)
