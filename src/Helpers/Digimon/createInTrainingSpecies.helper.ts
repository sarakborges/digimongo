import type { DigimonCaptureSettings, DigimonSpecies } from '../../Types'

const IN_TRAINING_CAPTURE_SETTINGS = {
  clicksRequired: 5,
  missEscapeChanceIncrease: 0.1,
  movementPattern: 'stationary' as const,
  movementSpeed: 0,
  hitboxWidth: 164,
  hitboxHeight: 164
}

type InTrainingSpeciesDefinition = Omit<
  DigimonSpecies,
  'stage' | 'attribute' | 'capture'
>

type InTrainingMovementSettings = Partial<
  Pick<
    DigimonCaptureSettings,
    | 'movementPattern'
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
  return {
    ...definition,
    stage: 'In-Training',
    attribute: 'None',
    capture: { ...IN_TRAINING_CAPTURE_SETTINGS, ...movement }
  }
}
