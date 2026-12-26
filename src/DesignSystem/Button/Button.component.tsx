import type { FC } from 'react'

import type { ButtonProps } from './Button.type'

import './Button.style.css'
import './ButtonDialogAction.style.css'
import './ButtonMenuOption.style.css'
import './ButtonSortOption.style.css'
import './ButtonTab.style.css'
import './ButtonTrainingAction.style.css'
import './ButtonVariants.style.css'

export const Button: FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'default',
  small = false,
  fullWidth = false,
  ...rest
}) => (
  <button
    className="button"
    data-button-variant={variant}
    data-button-size={size}
    data-button-small={small && size === 'control' ? 'true' : undefined}
    data-button-full-width={fullWidth ? 'true' : undefined}
    {...rest}
  >
    {children}
  </button>
)
