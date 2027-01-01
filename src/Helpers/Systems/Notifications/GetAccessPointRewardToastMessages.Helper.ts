import { DIGITAMA_BY_ID } from '@/GameData/Digitamas/Index'

import type { AccessPointInteractionResult } from '@/Types/Index'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'
import { getInventoryItemTexts } from '@/Helpers/Systems/Inventory/GetInventoryItemTexts.Helper'

export function getAccessPointRewardToastMessages(
  result: AccessPointInteractionResult
): string[] {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const messages: string[] = []
  const formatCount = (value: number) => numberFormatter.format(value)

  if (result.rewards.experience > 0) {
    messages.push(
      getTexts('GAME_POI_REWARD_EXPERIENCE', {
        '{{COUNT}}': formatCount(result.rewards.experience)
      })
    )
  }

  if (result.rewards.dailyBonus > 0) {
    messages.push(
      getTexts('GAME_POI_REWARD_DAILY_BONUS', {
        '{{COUNT}}': formatCount(result.rewards.dailyBonus)
      })
    )
  }

  if (result.rewards.digitalEnergy > 0) {
    messages.push(
      getTexts('GAME_POI_REWARD_DIGITAL_ENERGY', {
        '{{COUNT}}': formatCount(result.rewards.digitalEnergy)
      })
    )
  }

  const digitamaCounts = new Map<string, number>()
  result.rewards.digitamas.forEach(({ digitamaId }) => {
    const key = digitamaId ?? ''
    digitamaCounts.set(key, (digitamaCounts.get(key) ?? 0) + 1)
  })
  digitamaCounts.forEach((quantity, digitamaId) => {
    const digitamaName =
      DIGITAMA_BY_ID[digitamaId]?.name ??
      getTexts('GAME_COLLECTION_DIGITAMA_UNKNOWN')

    messages.push(
      getTexts('GAME_POI_REWARD_DIGITAMA', {
        '{{COUNT}}': formatCount(quantity),
        '{{NAME}}': digitamaName
      })
    )
  })

  result.rewards.items.forEach((reward) => {
    if (reward.quantity <= 0) return

    const item = getInventoryItemTexts(reward.itemId)
    messages.push(
      getTexts('GAME_POI_REWARD_ITEM', {
        '{{COUNT}}': formatCount(reward.quantity),
        '{{NAME}}': item.name.toUpperCase()
      })
    )
  })

  return messages
}
