import { isDigimonAttack } from './IsDigimonAttack.Helper'
import type { StoredAttackReference } from './StoredAttackReference.Type'

import type { DigimonAttack } from '@/Types/Index'

export function isStoredAttackReference(
  value: unknown,
  expectedType: DigimonAttack['type']
): value is StoredAttackReference {
  return (
    (typeof value === 'string' && value.trim().length > 0) ||
    (isDigimonAttack(value) && value.type === expectedType)
  )
}
