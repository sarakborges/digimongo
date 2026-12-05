import type { DigimonTrainingCost } from '../../Types'

import {
  DIGIMON_TRAINING_BASE_DIGITAL_ENERGY_COST,
  DIGIMON_TRAINING_BASE_SPECIES_CODE_COST,
  DIGIMON_TRAINING_LEVEL_TIER_SIZE
} from '../../Constants/Progression.constants'

export function getDigimonTrainingCost(
  level: number
): DigimonTrainingCost | null {
  if (
    !Number.isFinite(level) ||
    level < 1 ||
    level >= 50 ||
    !Number.isInteger(level * 2)
  ) {
    return null
  }

  const levelTier = Math.min(
    Math.floor((level - 1) / DIGIMON_TRAINING_LEVEL_TIER_SIZE),
    4
  )

  return {
    digitalEnergy:
      DIGIMON_TRAINING_BASE_DIGITAL_ENERGY_COST * (levelTier + 1),
    speciesCode: DIGIMON_TRAINING_BASE_SPECIES_CODE_COST * (levelTier + 1)
  }
}
