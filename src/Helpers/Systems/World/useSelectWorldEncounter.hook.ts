import { useCallback } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import type { DigimonEncounter } from '../../../Types'

export function useSelectWorldEncounter(
  setSelectedEncounter: Dispatch<
    SetStateAction<DigimonEncounter | null>
  >,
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
