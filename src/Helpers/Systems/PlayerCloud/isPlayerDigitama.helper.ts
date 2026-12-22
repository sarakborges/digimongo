import { DIGITAMA_BY_ID } from '../../../GameData/Digitamas'
import type { PlayerDigitama } from '../../../Types'

export function isPlayerDigitama(value: unknown): value is PlayerDigitama {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const digitama = value as Record<string, unknown>

  return (
    typeof digitama.id === 'string' &&
    digitama.id.trim().length > 0 &&
    (digitama.digitamaId === undefined ||
      (typeof digitama.digitamaId === 'string' &&
        DIGITAMA_BY_ID[digitama.digitamaId] !== undefined)) &&
    typeof digitama.foundAt === 'number' &&
    Number.isSafeInteger(digitama.foundAt) &&
    digitama.foundAt > 0
  )
}
