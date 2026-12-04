import type { CapturedDigimon } from '../../../Types'

export function isCapturedDigimon(value: unknown): value is CapturedDigimon {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  if (
    !('id' in value) ||
    !('speciesId' in value) ||
    !('name' in value) ||
    !('cp' in value) ||
    !('capturedAt' in value)
  ) {
    return false
  }

  return (
    typeof value.id === 'string' &&
    typeof value.speciesId === 'string' &&
    typeof value.name === 'string' &&
    typeof value.cp === 'number' &&
    Number.isFinite(value.cp) &&
    typeof value.capturedAt === 'number' &&
    Number.isFinite(value.capturedAt)
  )
}
