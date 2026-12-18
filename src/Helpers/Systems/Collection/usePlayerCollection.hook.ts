import { useCallback, useMemo, useRef } from 'react'

import {
  usePlayerCloudActionMutation,
  usePlayerCloudState
} from '../PlayerCloud'
import { readPlayerCollection } from './readPlayerCollection.helper'

export function usePlayerCollection() {
  const { data: cloudState } = usePlayerCloudState()
  const { mutateAsync: runPlayerAction } = usePlayerCloudActionMutation()
  const collection = useMemo(
    () => readPlayerCollection(cloudState),
    [cloudState]
  )
  const pendingActionKeys = useRef(new Map<string, string>())
  const inFlightActions = useRef(new Set<string>())

  const runIdempotentAction = useCallback(
    async (
      action: string,
      path: string,
      targetId: string,
      body: Record<string, string | number | boolean>
    ): Promise<boolean> => {
      const actionKey = action + ':' + targetId
      if (inFlightActions.current.has(actionKey)) return false

      inFlightActions.current.add(actionKey)
      const idempotencyKey =
        pendingActionKeys.current.get(actionKey) ?? window.crypto.randomUUID()
      pendingActionKeys.current.set(actionKey, idempotencyKey)

      try {
        await runPlayerAction({ path, body, idempotencyKey })
        pendingActionKeys.current.delete(actionKey)
        return true
      } catch (error) {
        console.error('Player Digimon action failed.', error)
        return false
      } finally {
        inFlightActions.current.delete(actionKey)
      }
    },
    [runPlayerAction]
  )

  const decomposeDigimon = useCallback(
    (digimonId: string) =>
      runIdempotentAction(
        'decompose',
        '/api/players/digimons/decompose',
        digimonId,
        { digimonId }
      ),
    [runIdempotentAction]
  )

  const powerUpDigimon = useCallback(
    (digimonId: string) =>
      runIdempotentAction(
        'power-up',
        '/api/players/digimons/power-up',
        digimonId,
        { digimonId }
      ),
    [runIdempotentAction]
  )

  const updateDigimonNickname = useCallback(
    async (digimonId: string, nickname: string): Promise<boolean> => {
      try {
        await runPlayerAction({
          path: '/api/players/digimons/nickname',
          body: { digimonId, nickname }
        })
        return true
      } catch (error) {
        console.error('Could not update Digimon nickname.', error)
        return false
      }
    },
    [runPlayerAction]
  )

  return {
    collection,
    decomposeDigimon,
    powerUpDigimon,
    updateDigimonNickname
  }
}
