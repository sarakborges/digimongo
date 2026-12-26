import type { FC } from 'react'

import type { ButtonProps } from './Button.type'

import './Button.style.css'
import './ButtonVariants.style.css'
import './ButtonTab.style.css'

export const Button: FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'default',
  small = false,
  ...rest
}) => (
  <button
    className="button"
    data-button-variant={variant}
    data-button-size={size}
    data-button-small={small && size === 'control' ? 'true' : undefined}
    {...rest}
  >
    {children}
  </button>
)
