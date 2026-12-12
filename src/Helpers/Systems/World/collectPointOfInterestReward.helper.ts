import { performPlayerCloudAction } from '../PlayerCloud/playerCloudStore.helper'

type CollectPointOfInterestRewardResult = {
  cooldownUntil: number
}

export async function collectPointOfInterestReward(
  pointId: string,
  idempotencyKey: string
): Promise<number> {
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

  if (!Number.isSafeInteger(result.cooldownUntil)) {
    throw new Error('The server returned an invalid Access Point cooldown.')
  }

  return result.cooldownUntil
}
