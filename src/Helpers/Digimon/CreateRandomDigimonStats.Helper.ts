import { getRandomDigimonIV } from './GetRandomDigimonIV.Helper'

import {
  MAX_WILD_DIGIMON_LEVEL,
  MIN_WILD_DIGIMON_LEVEL
} from '@/Constants/Game.Constants'

export function createRandomDigimonStats() {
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
