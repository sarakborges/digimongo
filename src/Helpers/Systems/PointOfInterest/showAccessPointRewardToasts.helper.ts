import type { AccessPointInteractionResult } from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'
import { getInventoryItemTexts } from '../Inventory/getInventoryItemTexts.helper'

export function showAccessPointRewardToasts(
  result: AccessPointInteractionResult,
  onToast: (message: string) => void
) {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const notifiedRewards = new Set<string>()

  result.rewards.items.forEach((reward) => {
    if (reward.quantity <= 0) return

    const item = getInventoryItemTexts(reward.itemId)
    const message = getTexts('GAME_POI_REWARD_ITEM', {
      '{{COUNT}}': numberFormatter.format(reward.quantity),
      '{{NAME}}': item.name.toUpperCase()
    })

    if (notifiedRewards.has(message)) return

    notifiedRewards.add(message)
    onToast(message)
  })
}
