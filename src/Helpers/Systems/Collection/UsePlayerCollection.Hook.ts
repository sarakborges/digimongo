import { useCallback, useRef } from 'react'

import { runPlayerCollectionAction } from './RunPlayerCollectionAction.Helper'
import { usePlayerCollectionData } from './UsePlayerCollectionData.Hook'
import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'

import type { DigimonEvolutionSelection } from '@/Types/Index'

import { performPlayerCloudAction } from '@/Helpers/Systems/PlayerCloud/Index'

export function usePlayerCollection() {
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const collection = usePlayerCollectionData()
  const pendingActionKeys = useRef(new Map<string, string>())
  const inFlightActions = useRef(new Set<string>())

  const decomposeDigimon = useCallback(
    (digimonId: string) =>
      runPlayerCollectionAction(
        'decompose',
        '/api/players/digimons/decompose',
        digimonId,
        { digimonId },
        pendingActionKeys.current,
        inFlightActions.current,
        notifyGameEvent
      ),
    [notifyGameEvent]
  )

  const powerUpDigimon = useCallback(
    (digimonId: string) =>
      runPlayerCollectionAction(
        'power-up',
        '/api/players/digimons/power-up',
        digimonId,
        { digimonId },
        pendingActionKeys.current,
        inFlightActions.current,
        notifyGameEvent
      ),
    [notifyGameEvent]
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
        inFlightActions.current,
        notifyGameEvent
      ),
    [notifyGameEvent]
  )

  const updateDigimonNickname = useCallback(
    async (digimonId: string, nickname: string): Promise<boolean> => {
      try {
        await performPlayerCloudAction('/api/players/digimons/nickname', {
          digimonId,
          nickname
        })
        return true
      } catch (error) {
        console.error('Could not update Digimon nickname.', error)
        return false
      }
    },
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
