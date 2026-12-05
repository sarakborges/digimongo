import type { DigimonSpecies } from '../Types'

export const DORIMON_SPECIES: DigimonSpecies = {
  id: 'dorimon',
  name: 'Dorimon',
  attribute: 'None',
  fields: ['Nature Spirits'],
  attacks: [
    {
      id: 'charge',
      name: 'Charge',
      type: 'fast',
      element: 'Null',
      damage: 5,
      cooldown: 1.5
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'fast',
      element: 'Water',
      damage: 7,
      cooldown: 2
    },
    {
      id: 'metal-drop',
      name: 'Metal Drop',
      type: 'charged',
      element: 'Steel',
      damage: 60,
      cooldown: 12
    }
  ],
  image: '/digimons/dorimon.webp',
  baseStats: {
    attack: 80,
    defense: 50,
    stamina: 70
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
