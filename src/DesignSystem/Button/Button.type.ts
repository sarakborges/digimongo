import type { ButtonHTMLAttributes } from 'react'

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'violet' | 'danger' | 'tab'
  size?: 'default' | 'control' | 'control-large'
  small?: boolean
  fullWidth?: boolean
}
