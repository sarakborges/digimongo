import { useCallback } from 'react'

import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../Types'
import type {
  CollectPointOfInterestRewardMutation,
  GameEventNotifier
} from './GameWorldInteractions.type'

export function useCollectPointOfInterestReward(
  selectedPointOfInterest: PointOfInterest | null,
  collectReward: CollectPointOfInterestRewardMutation,
  notifyGameEvent: GameEventNotifier
) {
  return useCallback(
    async (idempotencyKey: string): Promise<AccessPointInteractionResult> => {
      if (!selectedPointOfInterest) {
        throw new Error('No Access Point is selected.')
      }

      const result = await collectReward({
        pointId: selectedPointOfInterest.id,
        idempotencyKey
      })
      notifyGameEvent({ type: 'access-point-rewards', result })

      return result
    },
    [collectReward, notifyGameEvent, selectedPointOfInterest]
  )
}
