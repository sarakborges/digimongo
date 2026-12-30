import { isRecord } from './isRecord.helper'

export function isIntegerRecord(
  value: unknown,
  minimumValue = 0
): value is Record<string, number> {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([key, entry]) =>
        key.trim().length > 0 &&
        typeof entry === 'number' &&
        Number.isSafeInteger(entry) &&
        entry >= minimumValue
    )
  )
}
