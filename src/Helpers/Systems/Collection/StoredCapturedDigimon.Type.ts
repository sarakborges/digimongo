import type { StoredAttackReference } from './StoredAttackReference.Type'

import type { CapturedDigimon } from '@/Types/Index'

export type StoredCapturedDigimon = Omit<
  CapturedDigimon,
  'fastAttack' | 'chargedAttack'
> & {
  fastAttack?: StoredAttackReference
  chargedAttack?: StoredAttackReference
}
