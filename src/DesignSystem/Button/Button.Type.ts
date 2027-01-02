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
    | 'navy'
    | 'tab'
    | 'menu-option'
    | 'sort-option'
    | 'dialog-action'
  size?: 'compact' | 'default' | 'large'
  iconOnly?: boolean
  fullWidth?: boolean
}
