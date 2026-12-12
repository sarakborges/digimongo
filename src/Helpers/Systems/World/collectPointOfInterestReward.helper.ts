import { performPlayerCloudAction } from '../PlayerCloud/playerCloudStore.helper'

export async function collectPointOfInterestReward(
  pointId: string,
  idempotencyKey: string
): Promise<void> {
  const normalizedPointId = pointId.trim()

  if (!normalizedPointId) {
    throw new Error('An Access Point ID is required.')
  }

  const result = await performPlayerCloudAction(
    '/api/players/access-points/interactions',
    { accessPointId: normalizedPointId },
    idempotencyKey
  )

  if (
    typeof result.cooldownUntil !== 'number' ||
    !Number.isSafeInteger(result.cooldownUntil) ||
    result.cooldownUntil <= 0
  ) {
    throw new Error('The server returned an invalid Access Point cooldown.')
  }
}
