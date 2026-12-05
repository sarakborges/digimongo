import type { DigimonSpecies } from '../Types'

export const DORIMON_SPECIES: DigimonSpecies = {
  id: 'dorimon',
  name: 'Dorimon',
  attribute: 'Free',
  image: '/digimons/dorimon.webp',
  baseStats: {
    attack: 50,
    defense: 50,
    stamina: 50
  },
  capture: {
    clicksRequired: 5,
    missEscapeChanceIncrease: 0.1,
    movementPattern: 'stationary',
    movementSpeed: 0,
    hitboxWidth: 164,
    hitboxHeight: 164
  }
}

export const DIGIMON_SPECIES: Record<string, DigimonSpecies> = {
  [DORIMON_SPECIES.id]: DORIMON_SPECIES
}
