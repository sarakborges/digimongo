import type { DigimonIVs, DigimonSpecies } from '../../Types'

import { getCombatPowerMultiplier } from './getCombatPowerMultiplier.helper'

export function calculateDigimonCp(
  species: DigimonSpecies,
  ivs: DigimonIVs,
  level: number
): number {
  const attack = species.baseStats.attack + (ivs.attack ?? 0)
  const defense = species.baseStats.defense + (ivs.defense ?? 0)
  const stamina = species.baseStats.stamina + (ivs.stamina ?? 0)
  const multiplier = getCombatPowerMultiplier(level)

  return Math.max(
    10,
    Math.floor(
      (attack *
        Math.sqrt(defense) *
        Math.sqrt(stamina) *
        multiplier ** 2) /
        10
    )
  )
}
