import { useCallback } from 'react'

import type { InteractionSelectionSetter } from './GameWorldInteractions.Type'

import type { DigimonEncounter } from '@/Types/Index'

export function useSelectWorldEncounter(
  setSelectedEncounter: InteractionSelectionSetter<DigimonEncounter>,
  onTransition: () => void
) {
  return useCallback(
    (encounter: DigimonEncounter) => {
      setSelectedEncounter(encounter)
      onTransition()
    },
    [onTransition, setSelectedEncounter]
  )
}
