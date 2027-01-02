import type { DigimonCaptureSettings, DigimonSpecies } from '@/Types/Index'

export type InTrainingSpeciesDefinition = Omit<
  DigimonSpecies,
  'stage' | 'attribute' | 'capture' | 'patternDropChance'
> & {
  patternDropChance?: number
}

export type InTrainingMovementSettings = Partial<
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
