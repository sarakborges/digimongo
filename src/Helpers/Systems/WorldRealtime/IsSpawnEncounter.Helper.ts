import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function isSpawnEncounter(value: unknown): boolean {
  if (!isRecord(value) || !isRecord(value.ivs)) return false

  const { fastAttack, chargedAttack, level, ivs } = value

  return (
    typeof level === 'number' &&
    Number.isFinite(level) &&
    typeof ivs.attack === 'number' &&
    typeof ivs.defense === 'number' &&
    typeof ivs.stamina === 'number' &&
    isRecord(fastAttack) &&
    typeof fastAttack.id === 'string' &&
    fastAttack.type === 'fast' &&
    isRecord(chargedAttack) &&
    typeof chargedAttack.id === 'string' &&
    chargedAttack.type === 'charged'
  )
}
