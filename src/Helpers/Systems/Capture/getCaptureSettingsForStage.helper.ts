import type { DigimonCaptureSettings, DigimonStage } from '../../../Types'

const ROOKIE_MOVEMENT_SPEED_MULTIPLIER = 1.5
const ROOKIE_MIN_MOVEMENT_SPEED = 46
const ROOKIE_MIN_MOVEMENT_SPEED_VARIATION = 6

export function getCaptureSettingsForStage(
  settings: DigimonCaptureSettings,
  stage: DigimonStage
): DigimonCaptureSettings {
  if (stage !== 'Rookie') return settings

  const movementSpeed = Math.max(
    ROOKIE_MIN_MOVEMENT_SPEED,
    Math.round(settings.movementSpeed * ROOKIE_MOVEMENT_SPEED_MULTIPLIER)
  )
  let movementSpeedRange = settings.movementSpeedRange

  if (movementSpeedRange) {
    const { min, max } = movementSpeedRange
    const scaledMin = Math.max(
      ROOKIE_MIN_MOVEMENT_SPEED,
      Math.round(min * ROOKIE_MOVEMENT_SPEED_MULTIPLIER)
    )
    const scaledMax = Math.max(
      scaledMin + ROOKIE_MIN_MOVEMENT_SPEED_VARIATION,
      Math.round(max * ROOKIE_MOVEMENT_SPEED_MULTIPLIER)
    )

    movementSpeedRange = { min: scaledMin, max: scaledMax }
  }

  return {
    ...settings,
    movementSpeed,
    ...(movementSpeedRange ? { movementSpeedRange } : {})
  }
}
