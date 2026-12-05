import type { ButtonHTMLAttributes, FC } from 'react'

import './Button.style.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
}

export const Button: FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  ...rest
}) => (
  <button
    className={[
      'button',
      variant === 'secondary' && 'button-secondary',
      className
    ]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    {children}
  </button>
)
