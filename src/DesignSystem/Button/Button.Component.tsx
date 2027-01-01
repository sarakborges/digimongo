import type { FC } from 'react'

import type { ButtonProps } from './Button.Type'

import './Button.Style.css'
import './ButtonDialogAction.Style.css'
import './ButtonMenuOption.Style.css'
import './ButtonNavy.Style.css'
import './ButtonSortOption.Style.css'
import './ButtonTab.Style.css'
import './ButtonTrainingAction.Style.css'
import './ButtonVariants.Style.css'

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
