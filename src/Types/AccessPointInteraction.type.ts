export type AccessPointRewards = {
  experience: number
  dailyBonus: number
  digitalEnergy: number
}

export type AccessPointInteractionResult = {
  cooldownUntil: number
  rewards: AccessPointRewards
}
