import type { DigimonIVs } from '../../Types'

import {
  MAX_WILD_DIGIMON_LEVEL,
  MIN_WILD_DIGIMON_LEVEL
} from '../../Constants/Game.constants'

import { getRandomDigimonIV } from './getRandomDigimonIV.helper'

type RandomDigimonStats = {
  level: number
  ivs: DigimonIVs
}

export function createRandomDigimonStats(): RandomDigimonStats {
  const availableHalfLevels =
    (MAX_WILD_DIGIMON_LEVEL - MIN_WILD_DIGIMON_LEVEL) * 2 + 1
  const level =
    MIN_WILD_DIGIMON_LEVEL + Math.floor(Math.random() * availableHalfLevels) / 2

  return {
    level,
    ivs: {
      attack: getRandomDigimonIV(),
      defense: getRandomDigimonIV(),
      stamina: getRandomDigimonIV()
    }
  }
}
