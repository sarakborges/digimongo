const DEFAULT_MOVEMENT_FREQUENCY = 1.2

export function getMovementFrequency(frequency?: number) {
  return Math.max(0.2, frequency ?? DEFAULT_MOVEMENT_FREQUENCY)
}
