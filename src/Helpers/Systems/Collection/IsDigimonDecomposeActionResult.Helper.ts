import type { DigimonDecomposeActionResult } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'

export function isDigimonDecomposeActionResult(
  value: unknown
): value is DigimonDecomposeActionResult {
  if (!isRecord(value) || typeof value.digimonId !== 'string') return false
  if (typeof value.speciesId !== 'string' || !isRecord(value.rewards)) {
    return false
  }

  const quantity = value.rewards.speciesCode

  return Number.isSafeInteger(quantity) && Number(quantity) >= 0
}
