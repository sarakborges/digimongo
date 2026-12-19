import type {
  AccessPointInteractionResult
} from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'
import { getInventoryItemTexts } from '../Inventory/getInventoryItemTexts.helper'

export function showAccessPointRewardToasts(
  result: AccessPointInteractionResult,
  onToast: (message: string) => void
) {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const notifiedRewards = new Set<string>()
  const notifyReward = (message: string) => {
    if (notifiedRewards.has(message)) return

    notifiedRewards.add(message)
    onToast(message)
  }

  if (result.rewards.experience > 0) {
    notifyReward(
      getTexts('GAME_POI_REWARD_EXPERIENCE', {
        '{{COUNT}}': numberFormatter.format(result.rewards.experience)
      })
    )
  }

  if (result.rewards.dailyBonus > 0) {
    notifyReward(
      getTexts('GAME_POI_REWARD_DAILY_BONUS', {
        '{{COUNT}}': numberFormatter.format(result.rewards.dailyBonus)
      })
    )
  }

  if (result.rewards.digitalEnergy > 0) {
    notifyReward(
      getTexts('GAME_POI_REWARD_DIGITAL_ENERGY', {
        '{{COUNT}}': numberFormatter.format(result.rewards.digitalEnergy)
      })
    )
  }

  result.rewards.items.forEach((reward) => {
    const item = getInventoryItemTexts(reward.itemId)
    if (reward.quantity <= 0) return

    notifyReward(
      getTexts('GAME_POI_REWARD_ITEM', {
        '{{COUNT}}': numberFormatter.format(reward.quantity),
        '{{NAME}}': item.name.toUpperCase()
      })
    )
  })
}
