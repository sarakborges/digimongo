import dorimonImage from '../dorimon.webp'

import type { DigimonSpecies } from '../Types'

export const DORIMON_SPECIES: DigimonSpecies = {
  id: 'dorimon',
  name: 'Dorimon',
  image: dorimonImage,
  baseCp: 10,
  capture: {
    captureRate: 18,
    timeLimit: 30,
    movementPattern: 'stationary',
    movementSpeed: 0,
    hitboxWidth: 164,
    hitboxHeight: 164
  }
}

export const DIGIMON_SPECIES: Record<string, DigimonSpecies> = {
  [DORIMON_SPECIES.id]: DORIMON_SPECIES
}
