import type { DigimonAttack } from '@/Types'

type EquippedAttacks = {
  variant: 'equipped'
  attacks: { label: string; attack?: DigimonAttack }[]
}

type ReferenceAttacks = {
  variant: 'reference'
  attacks: string[]
}

export type DigimonAttacksSectionProps =
  | EquippedAttacks
  | ReferenceAttacks
