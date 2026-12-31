import type { CapturedDigimon } from '@/Types'
import type { StoredAttackReference } from './StoredAttackReference.Type'

export type StoredCapturedDigimon = Omit<
  CapturedDigimon,
  'fastAttack' | 'chargedAttack'
> & {
  fastAttack?: StoredAttackReference
  chargedAttack?: StoredAttackReference
}
