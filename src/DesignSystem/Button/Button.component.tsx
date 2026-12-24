import type { FC } from 'react'

import type { ButtonProps } from './Button.type'

import './Button.style.css'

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
