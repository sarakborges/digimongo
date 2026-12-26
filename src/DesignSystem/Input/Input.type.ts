import type { InputHTMLAttributes, ReactNode } from 'react'

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'className'
> & {
  id: string
  label: string
  hideLabel?: boolean
  icon?: ReactNode
  trailing?: ReactNode
  grow?: boolean
  variant?: 'default' | 'modal'
}
