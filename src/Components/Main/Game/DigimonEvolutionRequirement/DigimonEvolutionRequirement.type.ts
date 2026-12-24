export type DigimonEvolutionRequirementProps = {
  label: string
  quantity: number
  available: number
  percentage: number
  onDecrease: () => void
  onIncrease: () => void
  disabled?: boolean
  increaseDisabled?: boolean
}
