import type { AccessPointInteractionResult } from '@/Types/Index'

import { isPlayerDigitama } from '@/Helpers/Systems/PlayerCloud/IsPlayerDigitama.Helper'
import { performPlayerCloudAction } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'
import { isNonNegativeSafeInteger } from '@/Helpers/Systems/World/IsNonNegativeSafeInteger.Helper'
import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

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
    !isNonNegativeSafeInteger(result.serverTime) ||
    result.serverTime === 0 ||
    !isRecord(rewards)
  ) {
    throw new Error('The server returned invalid Access Point rewards.')
  }

  if (
    !isNonNegativeSafeInteger(rewards.experience) ||
    !isNonNegativeSafeInteger(rewards.dailyBonus) ||
    !isNonNegativeSafeInteger(rewards.digitalEnergy)
  ) {
    throw new Error('The server returned invalid Access Point rewards.')
  }

  const rawItems = rewards.items
  if (rawItems !== undefined && !Array.isArray(rawItems)) {
    throw new Error('The server returned invalid Access Point item rewards.')
  }

  const items: unknown[] = Array.isArray(rawItems) ? rawItems : []
  const itemRewards = items.map((item) => {
    if (
      !isRecord(item) ||
      typeof item.itemId !== 'string' ||
      !item.itemId.trim() ||
      !isNonNegativeSafeInteger(item.quantity) ||
      item.quantity === 0 ||
      !isNonNegativeSafeInteger(item.totalQuantity)
    ) {
      throw new Error('The server returned invalid Access Point item rewards.')
    }

    return {
      itemId: item.itemId,
      quantity: item.quantity,
      totalQuantity: item.totalQuantity
    }
  })

  const rawDigitamas: unknown[] = Array.isArray(rewards.digitamas)
    ? rewards.digitamas
    : []
  const digitamas = rawDigitamas.filter(isPlayerDigitama)

  if (digitamas.length !== rawDigitamas.length) {
    throw new Error(
      'The server returned invalid Access Point Digitama rewards.'
    )
  }

  return {
    cooldownUntil: result.cooldownUntil,
    serverTime: result.serverTime,
    rewards: {
      experience: rewards.experience,
      dailyBonus: rewards.dailyBonus,
      digitalEnergy: rewards.digitalEnergy,
      items: itemRewards,
      digitamas
    }
  }
}
