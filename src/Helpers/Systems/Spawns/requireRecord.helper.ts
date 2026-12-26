import { isRecord } from '../../Validation/isRecord.helper'

export function requireRecord(
  value: unknown,
  label: string
): Record<string, unknown> {
  if (!isRecord(value)) {
    throw new Error(`Invalid spawn data: ${label} must be an object.`)
  }

  return value
}
