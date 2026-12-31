import { useCallback } from 'react'

import type { DigimonEncounter } from '../../../Types'
import type { InteractionSelectionSetter } from './GameWorldInteractions.type'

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
