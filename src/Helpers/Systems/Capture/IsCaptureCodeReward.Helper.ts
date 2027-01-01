import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function isCaptureCodeReward(
  value: unknown,
  key: 'field' | 'attribute'
): boolean {
  return (
    isRecord(value) &&
    typeof value[key] === 'string' &&
    value[key].trim().length > 0 &&
    typeof value.quantity === 'number' &&
    Number.isSafeInteger(value.quantity) &&
    value.quantity > 0
  )
}
