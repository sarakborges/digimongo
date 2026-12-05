import type { DigimonAttribute } from './DigimonAttribute.type'

export type DigimonMovementPattern =
  | 'stationary'
  | 'horizontal'
  | 'vertical'
  | 'diagonal'
  | 'mixed'
  | 'chaotic'
  | 'unpredictable'

export type DigimonMovementRange = {
  min: number
  max: number
}

export type DigimonCaptureSettings = {
  clicksRequired: number
  missEscapeChanceIncrease: number
  movementPattern: DigimonMovementPattern
  movementSpeed: number
  movementSpeedRange?: DigimonMovementRange
  movementFrequency?: number
  movementPauseDuration?: DigimonMovementRange
  hitboxWidth: number
  hitboxHeight: number
}

export type DigimonBaseStats = {
  attack: number
  defense: number
  stamina: number
}

export type DigimonSpecies = {
  id: string
  name: string
  image: string
  attribute: DigimonAttribute
  baseStats: DigimonBaseStats
  capture: DigimonCaptureSettings
}

export type DigimonIVs = {
  attack?: number
  defense?: number
  stamina?: number
}

export type DigimonEncounter = {
  id: string
  speciesId: string
  name: string
  cp: number
  level: number
  ivs: DigimonIVs
  latitude: number
  longitude: number
}

export type CapturedDigimon = {
  id: string
  speciesId: string
  name: string
  cp: number
  capturedAt: number
  level?: number
  ivs?: DigimonIVs
}
