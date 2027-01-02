import { useCallback, useRef } from 'react'

import { runPlayerCollectionAction } from './RunPlayerCollectionAction.Helper'
import { updateDigimonNickname } from './UpdateDigimonNickname.Helper'
import { useDecomposePlayerDigimon } from './UseDecomposePlayerDigimon.Hook'
import { usePlayerCollectionData } from './UsePlayerCollectionData.Hook'

import type { DigimonEvolutionSelection } from '@/Types/Index'

export function usePlayerCollection() {
  const collection = usePlayerCollectionData()
  const pendingActionKeys = useRef(new Map<string, string>())
  const inFlightActions = useRef(new Set<string>())
  const decomposeDigimon = useDecomposePlayerDigimon()

  const powerUpDigimon = useCallback(
    (digimonId: string) =>
      runPlayerCollectionAction(
        'power-up',
        '/api/players/digimons/power-up',
        digimonId,
        { digimonId },
        pendingActionKeys.current,
        inFlightActions.current
      ),
    []
  )

  const evolveDigimon = useCallback(
    (
      digimonId: string,
      patternId: string,
      composition: DigimonEvolutionSelection[]
    ) =>
      runPlayerCollectionAction(
        'evolve',
        '/api/players/digimons/evolve',
        digimonId + ':' + patternId,
        { digimonId, patternId, composition: JSON.stringify(composition) },
        pendingActionKeys.current,
        inFlightActions.current
      ),
    []
  )

  return {
    collection,
    decomposeDigimon,
    powerUpDigimon,
    evolveDigimon,
    updateDigimonNickname
  }
}
