import { useEffect, useState } from 'react'

import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern,
  DigimonPatternRequirement
} from '../../Types'
import { getDigimonEvolutionAvailableUnits } from './getDigimonEvolutionAvailableUnits.helper'
import { getDigimonEvolutionComposition } from './getDigimonEvolutionComposition.helper'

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
  const [selection, setSelection] = useState<Record<string, number>>(() =>
    getMandatorySelection(pattern, resources)
  )
  const [isSaving, setIsSaving] = useState(false)
  const [hasError, setHasError] = useState(false)
  const progress = pattern.requirements.reduce(
    (total, item) =>
      total +
      (selection[item.type + ':' + item.resourceId] ?? 0) * item.percentage,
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

  useEffect(() => {
    setSelection((current) => ({
      ...current,
      ...getMandatorySelection(pattern, resources)
    }))
    setHasError(false)
  }, [pattern.id, resources.digitalEnergy])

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
      selection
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
    selection,
    progress,
    canConfirm,
    isSaving,
    hasError,
    changeQuantity,
    confirm
  }
}
