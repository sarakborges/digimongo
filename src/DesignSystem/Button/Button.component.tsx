import type { FC } from 'react'

import '@/DesignSystem/Button/Button.style.css'
import type { ButtonProps } from '@/DesignSystem/Button/Button.type'
import '@/DesignSystem/Button/ButtonDialogAction.style.css'
import '@/DesignSystem/Button/ButtonMenuOption.style.css'
import '@/DesignSystem/Button/ButtonNavy.style.css'
import '@/DesignSystem/Button/ButtonSortOption.style.css'
import '@/DesignSystem/Button/ButtonTab.style.css'
import '@/DesignSystem/Button/ButtonTrainingAction.style.css'
import '@/DesignSystem/Button/ButtonVariants.style.css'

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
