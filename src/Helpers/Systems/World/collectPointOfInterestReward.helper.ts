import type { AccessPointInteractionResult } from '../../../Types'
import { performPlayerCloudAction } from '../PlayerCloud/playerCloudStore.helper'

function isNonNegativeSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

export async function collectPointOfInterestReward(
  pointId: string,
  idempotencyKey: string
): Promise<AccessPointInteractionResult> {
  const normalizedPointId = pointId.trim()

  if (!normalizedPointId) {
    throw new Error('An Access Point ID is required.')
  }

  const result = await performPlayerCloudAction(
    '/api/players/access-points/interactions',
    { accessPointId: normalizedPointId },
    idempotencyKey
  )
  const rewards = result.rewards

  if (
    !isNonNegativeSafeInteger(result.cooldownUntil) ||
    result.cooldownUntil === 0 ||
    typeof rewards !== 'object' ||
    rewards === null ||
    Array.isArray(rewards)
  ) {
    throw new Error('The server returned invalid Access Point rewards.')
  }

  const rewardValues = rewards as Record<string, unknown>

  if (
    !isNonNegativeSafeInteger(rewardValues.experience) ||
    !isNonNegativeSafeInteger(rewardValues.dailyBonus) ||
    !isNonNegativeSafeInteger(rewardValues.digitalEnergy)
  ) {
    throw new Error('The server returned invalid Access Point rewards.')
  }

  return {
    cooldownUntil: result.cooldownUntil,
    rewards: {
      experience: rewardValues.experience,
      dailyBonus: rewardValues.dailyBonus,
      digitalEnergy: rewardValues.digitalEnergy
    }
  }
}
