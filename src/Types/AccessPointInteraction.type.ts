import type { PlayerDigitama } from './Digitama.type'

export type AccessPointItemReward = {
  itemId: string
  quantity: number
  totalQuantity: number
}

export type AccessPointRewards = {
  experience: number
  dailyBonus: number
  digitalEnergy: number
  items: AccessPointItemReward[]
  digitamas: PlayerDigitama[]
}

export type AccessPointInteractionResult = {
  cooldownUntil: number
  serverTime: number
  rewards: AccessPointRewards
}
