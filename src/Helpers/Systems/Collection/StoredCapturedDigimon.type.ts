import type { CapturedDigimon, DigimonAttack } from '../../../Types'

export type StoredAttackReference = DigimonAttack | string

export type StoredCapturedDigimon = Omit<
  CapturedDigimon,
  'fastAttack' | 'chargedAttack'
> & {
  fastAttack?: StoredAttackReference
  chargedAttack?: StoredAttackReference
}
