import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '../../../../Types'

export type DigimonEvolutionRequirementsListProps = {
  requirements: DigimonPatternRequirement[]
  resources: DigimonEvolutionResources
  selection: Record<string, number>
  disabled: boolean
  atLimit: boolean
  onQuantityChange: (
    requirement: DigimonPatternRequirement,
    change: number
  ) => void
}
