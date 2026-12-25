import type { ButtonHTMLAttributes } from 'react'

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'violet' | 'danger'
  size?: 'default' | 'control'
  small?: boolean
}
