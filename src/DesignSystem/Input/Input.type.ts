import type { InputHTMLAttributes, ReactNode } from 'react'

export type InputProps = {
  id: string
  label: string
  hideLabel?: boolean
  icon?: ReactNode
  trailing?: ReactNode
} & InputHTMLAttributes<HTMLInputElement>
