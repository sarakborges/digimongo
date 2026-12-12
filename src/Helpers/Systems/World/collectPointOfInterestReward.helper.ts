import { performPlayerCloudAction } from '../PlayerCloud/playerCloudStore.helper'

type CollectPointOfInterestRewardResult = {
  cooldownUntil: number
}

export async function collectPointOfInterestReward(
  pointId: string,
  idempotencyKey: string
): Promise<void> {
  const normalizedPointId = pointId.trim()

  if (!normalizedPointId) {
    throw new Error('An Access Point ID is required.')
  }

  const result =
    await performPlayerCloudAction<CollectPointOfInterestRewardResult>(
      '/api/players/access-points/interactions',
      { accessPointId: normalizedPointId },
      idempotencyKey
    )

  if (!Number.isSafeInteger(result.cooldownUntil) || result.cooldownUntil <= 0) {
    throw new Error('The server returned an invalid Access Point cooldown.')
  }
}
