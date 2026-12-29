import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '../../../../Types'

export type DigimonEvolutionRequirementsListProps = {
  requirements: DigimonPatternRequirement[]
  resources: DigimonEvolutionResources
  selection: Record<string, number>
  atLimit: boolean
  onQuantityChange?: (
    requirement: DigimonPatternRequirement,
    change: number
  ) => void
}
