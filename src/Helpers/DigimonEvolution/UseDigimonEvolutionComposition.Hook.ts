import { useState } from 'react'

import { getDigimonEvolutionAvailableUnits } from './GetDigimonEvolutionAvailableUnits.Helper'
import { getDigimonEvolutionComposition } from './GetDigimonEvolutionComposition.Helper'

import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern,
  DigimonPatternRequirement
} from '@/Types/Index'

type UseDigimonEvolutionCompositionProps = {
  pattern: DigimonPattern
  resources: DigimonEvolutionResources
  onConfirm: (composition: DigimonEvolutionSelection[]) => Promise<boolean>
  onComplete: () => void
}

function getMandatorySelection(
  pattern: DigimonPattern,
  resources: DigimonEvolutionResources
): Record<string, number> {
  return Object.fromEntries(
    pattern.requirements
      .filter((item) => item.mandatory)
      .map((item) => [
        item.type + ':' + item.resourceId,
        getDigimonEvolutionAvailableUnits(item, resources) > 0 ? 1 : 0
      ])
  )
}

export function useDigimonEvolutionComposition({
  pattern,
  resources,
  onConfirm,
  onComplete
}: UseDigimonEvolutionCompositionProps) {
  const [selection, setSelection] = useState<Record<string, number>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [hasError, setHasError] = useState(false)
  const effectiveSelection = {
    ...selection,
    ...getMandatorySelection(pattern, resources)
  }
  const progress = pattern.requirements
    .filter((item) => !item.mandatory)
    .reduce(
      (total, item) =>
        total +
        (effectiveSelection[item.type + ':' + item.resourceId] ?? 0) *
          item.percentage,
      0
    )
  const mandatoryRequirements = pattern.requirements.filter(
    (item) => item.mandatory
  )
  const canPayMandatoryRequirements = mandatoryRequirements.every(
    (item) => getDigimonEvolutionAvailableUnits(item, resources) > 0
  )
  const canConfirm =
    progress >= 100 &&
    mandatoryRequirements.length > 0 &&
    canPayMandatoryRequirements

  const changeQuantity = (item: DigimonPatternRequirement, change: number) => {
    if (item.mandatory) return

    const key = item.type + ':' + item.resourceId
    const available = getDigimonEvolutionAvailableUnits(item, resources)
    setSelection((current) => ({
      ...current,
      [key]: Math.min(available, Math.max(0, (current[key] ?? 0) + change))
    }))
    setHasError(false)
  }

  const confirm = async () => {
    if (!canConfirm || isSaving) return

    setIsSaving(true)
    setHasError(false)
    const composition = getDigimonEvolutionComposition(
      pattern.requirements,
      effectiveSelection
    )

    try {
      if (await onConfirm(composition)) onComplete()
      else setHasError(true)
    } catch {
      setHasError(true)
    } finally {
      setIsSaving(false)
    }
  }

  return {
    selection: effectiveSelection,
    progress,
    canConfirm,
    isSaving,
    hasError,
    changeQuantity,
    confirm
  }
}
