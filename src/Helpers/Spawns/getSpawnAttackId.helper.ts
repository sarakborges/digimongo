import { isRecord } from '../Validation/isRecord.helper'

export function getSpawnAttackId(
  value: unknown,
  legacyAttack: unknown
): string | null {
  if (typeof value === 'string') {
    return value
  }

  if (isRecord(legacyAttack) && typeof legacyAttack.id === 'string') {
    return legacyAttack.id
  }

  return null
}
