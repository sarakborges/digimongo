import type { ButtonHTMLAttributes, FC } from 'react'

import './Button.style.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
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
