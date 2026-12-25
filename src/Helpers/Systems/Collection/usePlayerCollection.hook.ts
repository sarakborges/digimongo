import { useCallback, useMemo, useRef } from 'react'

import type {
  DigimonEvolutionSelection,
  GameNotification
} from '../../../Types'
import { performPlayerCloudAction, usePlayerCloudState } from '../PlayerCloud'
import { isDigimonDecomposeActionResult } from './isDigimonDecomposeActionResult.helper'
import { readPlayerCollection } from './readPlayerCollection.helper'

type UsePlayerCollectionProps = {
  notifyGameEvent: (notification: GameNotification) => void
}

export function usePlayerCollection({
  notifyGameEvent
}: UsePlayerCollectionProps) {
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )
  const runPlayerAction = useCallback(
    ({
      path,
      body,
      idempotencyKey
    }: {
      path: string
      body: Record<string, string | number | boolean>
      idempotencyKey?: string
    }) => performPlayerCloudAction(path, body, idempotencyKey),
    []
  )
  const collection = useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
  const pendingActionKeys = useRef(new Map<string, string>())
  const inFlightActions = useRef(new Set<string>())

  const runIdempotentAction = useCallback(
    async (
      action: 'decompose' | 'power-up' | 'evolve',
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
        const result = await runPlayerAction({ path, body, idempotencyKey })

        if (action === 'decompose') {
          if (!isDigimonDecomposeActionResult(result)) {
            throw new Error('Invalid Digimon decompose reward response.')
          }

          notifyGameEvent({ type: 'digimon-decompose-rewards', result })
        }

        pendingActionKeys.current.delete(actionKey)
        return true
      } catch (error) {
        console.error('Player Digimon action failed.', error)
        return false
      } finally {
        inFlightActions.current.delete(actionKey)
      }
    },
    [notifyGameEvent, runPlayerAction]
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

  const evolveDigimon = useCallback(
    (
      digimonId: string,
      patternId: string,
      composition: DigimonEvolutionSelection[]
    ) =>
      runIdempotentAction(
        'evolve',
        '/api/players/digimons/evolve',
        digimonId + ':' + patternId,
        { digimonId, patternId, composition: JSON.stringify(composition) }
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
    evolveDigimon,
    updateDigimonNickname
  }
}
