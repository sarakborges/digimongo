import { getDigimonAttacks } from './GetDigimonAttacks.Helper'
import { DIGIMON_FIELD_BY_NAME } from '@/GameData/Fields/Index'

import type { DigimonCaptureSettings, DigimonSpecies } from '@/Types/Index'

const IN_TRAINING_CAPTURE_SETTINGS = {
  clicksRequired: 5,
  missEscapeChanceIncrease: 0.1,
  movementPatterns: [],
  movementSpeed: 0,
  hitboxWidth: 164,
  hitboxHeight: 164
}

const DEFAULT_PATTERN_DROP_CHANCE = 0.05

type InTrainingSpeciesDefinition = Omit<
  DigimonSpecies,
  'stage' | 'attribute' | 'capture' | 'patternDropChance'
> & {
  patternDropChance?: number
}

type InTrainingMovementSettings = Partial<
  Pick<
    DigimonCaptureSettings,
    | 'movementPatterns'
    | 'movementBehavior'
    | 'movementSpeed'
    | 'movementSpeedRange'
    | 'movementFrequency'
    | 'movementPauseDuration'
  >
>

export function createInTrainingSpecies(
  definition: InTrainingSpeciesDefinition,
  movement: InTrainingMovementSettings = {}
): DigimonSpecies {
  if (definition.fields.some((field) => !DIGIMON_FIELD_BY_NAME[field])) {
    throw new TypeError(
      'In-Training species Fields must match the Field catalog.'
    )
  }

  const attacks = getDigimonAttacks(definition.attackIds)

  if (
    !attacks.some((attack) => attack.type === 'fast') ||
    !attacks.some((attack) => attack.type === 'charged')
  ) {
    throw new TypeError(
      'In-Training species must define fast and charged attack IDs.'
    )
  }

  const patternDropChance =
    definition.patternDropChance ?? DEFAULT_PATTERN_DROP_CHANCE

  if (
    !Number.isFinite(patternDropChance) ||
    patternDropChance < 0 ||
    patternDropChance > 1
  ) {
    throw new RangeError('Pattern drop chance must be between 0 and 1.')
  }

  return {
    ...definition,
    patternDropChance,
    stage: 'In-Training',
    attribute: 'No Attribute',
    capture: { ...IN_TRAINING_CAPTURE_SETTINGS, ...movement }
  }
}
