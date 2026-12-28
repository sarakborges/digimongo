export type DigimonEvolutionRequirementProps = {
  label: string
  artwork?: string
  artworkSize?: 'default' | 'small'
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
