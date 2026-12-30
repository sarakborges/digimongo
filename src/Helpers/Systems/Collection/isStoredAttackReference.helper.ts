import type { DigimonAttack } from '../../../Types'
import type { StoredAttackReference } from './StoredCapturedDigimon.type'
import { isDigimonAttack } from './isDigimonAttack.helper'

export function isStoredAttackReference(
  value: unknown,
  expectedType: DigimonAttack['type']
): value is StoredAttackReference {
  return (
    (typeof value === 'string' && value.trim().length > 0) ||
    (isDigimonAttack(value) && value.type === expectedType)
  )
}
