import type { StoredCapturedDigimon } from './StoredCapturedDigimon.type'
import { isDigimonIVs } from './isDigimonIVs.helper'
import { isStoredAttackReference } from './isStoredAttackReference.helper'

export type { StoredCapturedDigimon } from './StoredCapturedDigimon.type'

export function isCapturedDigimon(
  value: unknown
): value is StoredCapturedDigimon {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  if (
    !('id' in value) ||
    !('speciesId' in value) ||
    !('name' in value) ||
    !('capturedAt' in value)
  ) {
    return false
  }

  if ('ivs' in value && value.ivs !== undefined && !isDigimonIVs(value.ivs)) {
    return false
  }

  if (
    'nickname' in value &&
    value.nickname !== undefined &&
    (typeof value.nickname !== 'string' || value.nickname.length > 24)
  ) {
    return false
  }

  if (
    'city' in value &&
    value.city !== undefined &&
    typeof value.city !== 'string'
  ) {
    return false
  }

  if (
    'fastAttack' in value &&
    value.fastAttack !== undefined &&
    !isStoredAttackReference(value.fastAttack, 'fast')
  ) {
    return false
  }

  if (
    'chargedAttack' in value &&
    value.chargedAttack !== undefined &&
    !isStoredAttackReference(value.chargedAttack, 'charged')
  ) {
    return false
  }

  if (
    'level' in value &&
    value.level !== undefined &&
    (typeof value.level !== 'number' ||
      !Number.isFinite(value.level) ||
      value.level < 1 ||
      value.level > 50 ||
      !Number.isInteger(value.level * 2))
  ) {
    return false
  }

  return (
    typeof value.id === 'string' &&
    typeof value.speciesId === 'string' &&
    typeof value.name === 'string' &&
    typeof value.capturedAt === 'number' &&
    Number.isFinite(value.capturedAt)
  )
}
