import type {
  DigimonCaptureSettings,
  DigimonStage
} from '../../../Types'

const ROOKIE_MOVEMENT_SPEED_MULTIPLIER = 1.25

export function getCaptureSettingsForStage(
  settings: DigimonCaptureSettings,
  stage: DigimonStage
): DigimonCaptureSettings {
  if (stage !== 'Rookie') return settings

  return {
    ...settings,
    movementSpeed: Math.round(
      settings.movementSpeed * ROOKIE_MOVEMENT_SPEED_MULTIPLIER
    ),
    ...(settings.movementSpeedRange
      ? {
          movementSpeedRange: {
            min: Math.round(
              settings.movementSpeedRange.min *
                ROOKIE_MOVEMENT_SPEED_MULTIPLIER
            ),
            max: Math.round(
              settings.movementSpeedRange.max *
                ROOKIE_MOVEMENT_SPEED_MULTIPLIER
            )
          }
        }
      : {})
  }
}
