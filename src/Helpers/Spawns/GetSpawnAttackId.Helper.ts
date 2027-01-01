import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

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
