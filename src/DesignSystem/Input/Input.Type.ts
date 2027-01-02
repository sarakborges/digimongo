import type { InputHTMLAttributes, ReactNode } from 'react'

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'className'
> & {
  id: string
  label: string
  icon?: ReactNode
  trailing?: ReactNode
  variant?: 'default' | 'modal'
}
