import type {
  DigimonAttack,
  DigimonAttackId,
  DigimonAttackSelection
} from './DigimonAttack.type'
import type { DigimonAttribute } from './DigimonAttribute.type'

export type DigimonMovementPattern =
  'horizontal' | 'vertical' | 'diagonal' | 'echoing'

export type DigimonMovementBehavior = 'boundary' | 'chaotic' | 'unpredictable'
export type DigimonMovementTrajectory = 'linear' | 'curved'

export type DigimonMovementRange = {
  min: number
  max: number
}

export type DigimonCaptureSettings = {
  clicksRequired: number
  missEscapeChanceIncrease: number
  movementPatterns: DigimonMovementPattern[]
  movementBehavior?: DigimonMovementBehavior
  movementTrajectory?: DigimonMovementTrajectory
  movementSpeed: number
  movementSpeedRange?: DigimonMovementRange
  movementFrequency?: number
  movementPauseDuration?: DigimonMovementRange
  hitboxWidth: number
  hitboxHeight: number
}

export type DigimonStage =
  'Fresh' | 'In-Training' | 'Rookie' | 'Champion' | 'Ultimate' | 'Mega'

export type DigimonBaseStats = {
  attack: number
  defense: number
  stamina: number
}

export type DigimonRewardRange = {
  min: number
  max: number
}

export type DigimonSpecies = {
  id: string
  name: string
  japaneseName: string
  stage: DigimonStage
  image?: string
  attribute: DigimonAttribute
  fields: string[]
  attackIds: DigimonAttackId[]
  patternIds?: string[]
  referenceAttacks?: string[]
  baseStats: DigimonBaseStats
  codeFragmentDrop: DigimonRewardRange
  patternDropChance: number
  description: string
  referenceUrl: string
  capture: DigimonCaptureSettings
}

export type DigimonIVs = {
  attack?: number
  defense?: number
  stamina?: number
}

export type DigimonEncounter = DigimonAttackSelection & {
  id: string
  speciesId: string
  name: string
  level: number
  ivs: DigimonIVs
  latitude: number
  longitude: number
  city?: string
}

export type CapturedDigimon = {
  id: string
  speciesId: string
  name: string
  nickname?: string
  capturedAt: number
  level?: number
  ivs?: DigimonIVs
  fastAttack?: DigimonAttack
  chargedAttack?: DigimonAttack
  city?: string
}
