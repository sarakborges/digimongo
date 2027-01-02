import type { PlayerFriendGiftRewards } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function getFriendGiftRewardToastMessages(
  rewards: PlayerFriendGiftRewards
): string[] {
  return [
    ...(rewards.experience > 0
      ? [
          getTexts('GAME_FRIENDS_GIFT_EXP_REWARD_TOAST', {
            '{{COUNT}}': String(rewards.experience)
          })
        ]
      : []),
    ...(rewards.digitalEnergy > 0
      ? [
          getTexts('GAME_FRIENDS_GIFT_ENERGY_REWARD_TOAST', {
            '{{COUNT}}': String(rewards.digitalEnergy)
          })
        ]
      : []),
    ...(rewards.digitamas > 0
      ? [
          getTexts('GAME_FRIENDS_GIFT_DIGITAMA_REWARD_TOAST', {
            '{{COUNT}}': String(rewards.digitamas)
          })
        ]
      : [])
  ]
}
