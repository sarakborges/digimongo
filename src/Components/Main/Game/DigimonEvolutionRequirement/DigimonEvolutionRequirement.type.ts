import type { ReactNode } from 'react'

export type DigimonEvolutionRequirementProps = {
  label: string
  artwork?: string
  icon?: ReactNode
  quantity: number
  available: number
  percentage: number
  amountPerUnit: number
  mandatory?: boolean
  onDecrease: () => void
  onIncrease: () => void
  disabled?: boolean
  increaseDisabled?: boolean
}
