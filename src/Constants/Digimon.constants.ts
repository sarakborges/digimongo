import type { DigimonSpecies } from '../Types'

const IN_TRAINING_CAPTURE_SETTINGS = {
  clicksRequired: 5,
  missEscapeChanceIncrease: 0.1,
  movementPattern: 'stationary' as const,
  movementSpeed: 0,
  hitboxWidth: 164,
  hitboxHeight: 164
}

type InTrainingSpeciesDefinition = Pick<
  DigimonSpecies,
  'id' | 'name' | 'japaneseName' | 'fields' | 'attacks' | 'baseStats'
>

function createInTrainingSpecies(
  definition: InTrainingSpeciesDefinition
): DigimonSpecies {
  return {
    ...definition,
    stage: 'In-Training',
    attribute: 'None',
    capture: { ...IN_TRAINING_CAPTURE_SETTINGS }
  }
}

export const DORIMON_SPECIES: DigimonSpecies = {
  id: 'dorimon',
  name: 'Dorimon',
  japaneseName: 'ドリモン',
  stage: 'In-Training',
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
  capture: { ...IN_TRAINING_CAPTURE_SETTINGS }
}

export const KOROMON_SPECIES = createInTrainingSpecies({
  id: 'koromon',
  name: 'Koromon',
  japaneseName: 'コロモン',
  fields: ['Virus Busters'],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 6,
      cooldown: 1.7
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'charged',
      element: 'Water',
      damage: 28,
      cooldown: 7.5
    },
    {
      id: 'poyoyon-tackle',
      name: 'Poyoyon Tackle',
      type: 'charged',
      element: 'Null',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 62,
    defense: 50,
    stamina: 68
  }
})

export const TUNOMON_SPECIES = createInTrainingSpecies({
  id: 'tunomon',
  name: 'Tunomon',
  japaneseName: 'ツノモン',
  fields: [],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.7
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'charged',
      element: 'Water',
      damage: 26,
      cooldown: 7.5
    },
    {
      id: 'tackle',
      name: 'Tackle',
      type: 'charged',
      element: 'Null',
      damage: 30,
      cooldown: 7
    }
  ],
  baseStats: {
    attack: 68,
    defense: 60,
    stamina: 64
  }
})

export const PYOCOMON_SPECIES = createInTrainingSpecies({
  id: 'pyocomon',
  name: 'Pyocomon',
  japaneseName: 'ピョコモン',
  fields: ['Wind Guardians'],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.7
    },
    {
      id: 'shabon-flower',
      name: 'Shabon Flower',
      type: 'charged',
      element: 'Water',
      damage: 32,
      cooldown: 7
    }
  ],
  baseStats: {
    attack: 55,
    defense: 50,
    stamina: 72
  }
})

export const MOCHIMON_SPECIES = createInTrainingSpecies({
  id: 'mochimon',
  name: 'Mochimon',
  japaneseName: 'モチモン',
  fields: ['Nature Spirits'],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'shinshukusei-no-aru-awa',
      name: 'Shinshukusei no aru Awa',
      type: 'charged',
      element: 'Water',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 50,
    defense: 72,
    stamina: 63
  }
})

export const TANEMON_SPECIES = createInTrainingSpecies({
  id: 'tanemon',
  name: 'Tanemon',
  japaneseName: 'タネモン',
  fields: [],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'nenchakusei-no-awa',
      name: 'Nenchakusei no Awa',
      type: 'charged',
      element: 'Water',
      damage: 28,
      cooldown: 7.5
    },
    {
      id: 'tackle',
      name: 'Tackle',
      type: 'charged',
      element: 'Null',
      damage: 30,
      cooldown: 7
    }
  ],
  baseStats: {
    attack: 54,
    defense: 64,
    stamina: 70
  }
})

export const PUKAMON_SPECIES = createInTrainingSpecies({
  id: 'pukamon',
  name: 'Pukamon',
  japaneseName: 'プカモン',
  fields: ['Deep Savers'],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 6,
      cooldown: 1.8
    },
    {
      id: 'kuuki-no-awa',
      name: 'Kuuki no Awa',
      type: 'charged',
      element: 'Water',
      damage: 26,
      cooldown: 6.5
    },
    {
      id: 'shabon-no-awa',
      name: 'Shabon no Awa',
      type: 'charged',
      element: 'Water',
      damage: 30,
      cooldown: 7.5
    }
  ],
  baseStats: {
    attack: 58,
    defense: 60,
    stamina: 68
  }
})

export const TOKOMON_SPECIES = createInTrainingSpecies({
  id: 'tokomon',
  name: 'Tokomon',
  japaneseName: 'トコモン',
  fields: ['Virus Busters'],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'kamitsuki',
      name: 'Kamitsuki',
      type: 'fast',
      element: 'Null',
      damage: 7,
      cooldown: 1.5
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'charged',
      element: 'Water',
      damage: 31,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 68,
    defense: 46,
    stamina: 60
  }
})

export const NYAROMON_SPECIES = createInTrainingSpecies({
  id: 'nyaromon',
  name: 'Nyaromon',
  japaneseName: 'ニャロモン',
  fields: ['Virus Busters'],
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'fox-tail',
      name: 'Fox Tail',
      type: 'charged',
      element: 'Null',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 64,
    defense: 48,
    stamina: 64
  }
})

export const DIGIMON_SPECIES: Record<string, DigimonSpecies> = {
  [DORIMON_SPECIES.id]: DORIMON_SPECIES,
  [KOROMON_SPECIES.id]: KOROMON_SPECIES,
  [TUNOMON_SPECIES.id]: TUNOMON_SPECIES,
  [PYOCOMON_SPECIES.id]: PYOCOMON_SPECIES,
  [MOCHIMON_SPECIES.id]: MOCHIMON_SPECIES,
  [TANEMON_SPECIES.id]: TANEMON_SPECIES,
  [PUKAMON_SPECIES.id]: PUKAMON_SPECIES,
  [TOKOMON_SPECIES.id]: TOKOMON_SPECIES,
  [NYAROMON_SPECIES.id]: NYAROMON_SPECIES
}
