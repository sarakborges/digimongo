import { isRecord } from './isRecord.helper'

export function requireRecord(value: unknown, label: string): JsonRecord {
  if (!isRecord(value)) {
    throw new Error(`Invalid spawn data: ${label} must be an object.`)
  }

  return value
}
