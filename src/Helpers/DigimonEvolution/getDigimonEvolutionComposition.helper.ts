import type {
  DigimonEvolutionSelection,
  DigimonPatternRequirement
} from '@/Types/Index'

export function getDigimonEvolutionComposition(
  requirements: DigimonPatternRequirement[],
  selection: Record<string, number>
): DigimonEvolutionSelection[] {
  return requirements.flatMap((item) => {
    const quantity = selection[item.type + ':' + item.resourceId] ?? 0
    return quantity > 0
      ? [{ type: item.type, resourceId: item.resourceId, quantity }]
      : []
  })
}
