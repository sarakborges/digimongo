import { useCallback, useEffect, useRef, useState } from 'react'

import {
  performPlayerCloudAction,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'
import { readPlayerDigitamas } from './digitamasStorage.helper'

export function usePlayerDigitamas() {
  const [digitamas, setDigitamas] = useState(readPlayerDigitamas)
  const pendingActionKeys = useRef(new Map<string, string>())
  const inFlightActions = useRef(new Set<string>())

  useEffect(
    () =>
      subscribePlayerCloudState(() => {
        setDigitamas(readPlayerDigitamas())
      }),
    []
  )

  const consumeDigitama = useCallback(
    async (
      action: 'remove' | 'hatch',
      digitamaId: string
    ): Promise<boolean> => {
      if (!digitamaId.trim()) return false

      const actionKey = action + ':' + digitamaId
      if (inFlightActions.current.has(actionKey)) return false

      inFlightActions.current.add(actionKey)
      const idempotencyKey =
        pendingActionKeys.current.get(actionKey) ??
        window.crypto.randomUUID()
      pendingActionKeys.current.set(actionKey, idempotencyKey)

      try {
        await performPlayerCloudAction(
          '/api/players/digitamas/' + action,
          { digitamaId },
          idempotencyKey
        )
        pendingActionKeys.current.delete(actionKey)
        return true
      } catch (error) {
        console.error('Player Digitama action failed.', error)
        return false
      } finally {
        inFlightActions.current.delete(actionKey)
      }
    },
    []
  )

  return {
    digitamas,
    removeDigitama: (digitamaId: string) =>
      consumeDigitama('remove', digitamaId),
    hatchDigitama: (digitamaId: string) =>
      consumeDigitama('hatch', digitamaId)
  }
}
