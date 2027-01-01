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
    | 'training-action'
    | 'dialog-action'
  size?:
    | 'default'
    | 'control'
    | 'control-large'
    | 'control-mini'
    | 'action'
    | 'action-large'
  small?: boolean
  fullWidth?: boolean
}
