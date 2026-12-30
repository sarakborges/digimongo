import type { DigimonAttack } from '../../../Types'
import { isDigimonAttack } from './isDigimonAttack.helper'
import type { StoredAttackReference } from './StoredCapturedDigimon.type'

export function isStoredAttackReference(
  value: unknown,
  expectedType: DigimonAttack['type']
): value is StoredAttackReference {
  return (
    (typeof value === 'string' && value.trim().length > 0) ||
    (isDigimonAttack(value) && value.type === expectedType)
  )
}
