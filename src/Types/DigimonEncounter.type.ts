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
  missEscapeChance: number
  timeLimit: number
  movementPattern: DigimonMovementPattern
  movementSpeed: number
  movementSpeedRange?: DigimonMovementRange
  movementFrequency?: number
  movementPauseDuration?: DigimonMovementRange
  hitboxWidth: number
  hitboxHeight: number
}

export type DigimonSpecies = {
  id: string
  name: string
  image: string
  baseCp: number
  capture: DigimonCaptureSettings
}

export type DigimonEncounter = {
  id: string
  speciesId: string
  name: string
  cp: number
  latitude: number
  longitude: number
}

export type CapturedDigimon = {
  id: string
  speciesId: string
  name: string
  cp: number
  capturedAt: number
}
