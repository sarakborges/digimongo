import type { ButtonHTMLAttributes } from 'react'

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
> & {
  variant?:
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'violet'
    | 'danger'
    | 'tab'
    | 'menu-option'
    | 'training-action'
  size?: 'default' | 'control' | 'control-large'
  small?: boolean
  fullWidth?: boolean
}
