import type { AccessPointInteractionResult } from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'
import { getInventoryItemTexts } from '../Inventory/getInventoryItemTexts.helper'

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

  if (result.rewards.digitamas.length > 0) {
    messages.push(
      getTexts('GAME_POI_REWARD_DIGITAMA', {
        '{{COUNT}}': formatCount(result.rewards.digitamas.length)
      })
    )
  }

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
