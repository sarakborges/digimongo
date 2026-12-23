import type { DigimonMovementPattern } from '../../../Types'

const DEFAULT_MOVEMENT_FREQUENCIES: Record<DigimonMovementPattern, number> = {
  stationary: 1.5,
  echoing: 1.5,
  horizontal: 1.5,
  vertical: 1.5,
  diagonal: 1.5,
  mixed: 1.25,
  chaotic: 0.55,
  unpredictable: 1.8
}

export function getMovementFrequency(
  pattern: DigimonMovementPattern,
  frequency?: number
) {
  return Math.max(0.2, frequency ?? DEFAULT_MOVEMENT_FREQUENCIES[pattern])
}
