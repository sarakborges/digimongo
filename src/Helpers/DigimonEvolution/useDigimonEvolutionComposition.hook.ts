import { useState } from 'react'
import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern,
  DigimonPatternRequirement
} from '../../Types'
import {
  getDigimonEvolutionAvailableUnits,
  getDigimonEvolutionComposition
} from './getDigimonEvolutionAvailableUnits.helper'
import { getDigimonEvolutionComposition } from './getDigimonEvolutionComposition.helper'

type UseDigimonEvolutionCompositionProps = {
  pattern: DigimonPattern
  resources: DigimonEvolutionResources
  onConfirm: (composition: DigimonEvolutionSelection[]) => Promise<boolean>
  onComplete: () => void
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
  const progress = pattern.requirements.reduce(
    (total, item) =>
      total +
      (selection[item.type + ':' + item.resourceId] ?? 0) * item.percentage,
    0
  )

  const changeQuantity = (
    item: DigimonPatternRequirement,
    change: number
  ) => {
    const key = item.type + ':' + item.resourceId
    const available = getDigimonEvolutionAvailableUnits(item, resources)
    setSelection((current) => ({
      ...current,
      [key]: Math.min(available, Math.max(0, (current[key] ?? 0) + change))
    }))
    setHasError(false)
  }

  const confirm = async () => {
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
    isSaving,
    hasError,
    changeQuantity,
    confirm
  }
}
