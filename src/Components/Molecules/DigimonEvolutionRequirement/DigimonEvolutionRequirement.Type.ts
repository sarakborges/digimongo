import type { DigimonPatternRequirement } from '@/Types/Index'

export type DigimonEvolutionRequirementProps = {
  requirement: DigimonPatternRequirement
  quantity: number
  available: number
  onDecrease?: () => void
  onIncrease?: () => void
}
