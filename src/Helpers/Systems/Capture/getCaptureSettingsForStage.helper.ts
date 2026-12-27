import type { DigimonCaptureSettings, DigimonStage } from '../../../Types'

const ROOKIE_MOVEMENT_SPEED_MULTIPLIER = 1.5
const ROOKIE_MIN_MOVEMENT_SPEED = 46
const ROOKIE_MIN_MOVEMENT_SPEED_VARIATION = 6

export function getCaptureSettingsForStage(
  settings: DigimonCaptureSettings,
  stage: DigimonStage
): DigimonCaptureSettings {
  if (stage !== 'Rookie') return settings

  const movementSpeedRange = settings.movementSpeedRange
    ? {
        min: Math.max(
          ROOKIE_MIN_MOVEMENT_SPEED,
          Math.round(
            settings.movementSpeedRange.min * ROOKIE_MOVEMENT_SPEED_MULTIPLIER
          )
        ),
        max: 0
      }
    : undefined

  if (movementSpeedRange && settings.movementSpeedRange) {
    movementSpeedRange.max = Math.max(
      movementSpeedRange.min + ROOKIE_MIN_MOVEMENT_SPEED_VARIATION,
      Math.round(
        settings.movementSpeedRange.max * ROOKIE_MOVEMENT_SPEED_MULTIPLIER
      )
    )
  }

  return {
    ...settings,
    movementSpeed: Math.max(
      ROOKIE_MIN_MOVEMENT_SPEED,
      Math.round(
        settings.movementSpeed * ROOKIE_MOVEMENT_SPEED_MULTIPLIER
      )
    ),
    ...(movementSpeedRange ? { movementSpeedRange } : {})
  }
}
