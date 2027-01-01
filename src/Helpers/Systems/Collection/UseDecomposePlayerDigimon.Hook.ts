import { useCallback, useRef } from 'react'

import { runPlayerCollectionAction } from './RunPlayerCollectionAction.Helper'
import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'

export function useDecomposePlayerDigimon() {
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const pendingActionKeys = useRef(new Map<string, string>())
  const inFlightActions = useRef(new Set<string>())

  return useCallback(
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
}
