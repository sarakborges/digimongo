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
}

export type AccessPointInteractionResult = {
  cooldownUntil: number
  rewards: AccessPointRewards
}
