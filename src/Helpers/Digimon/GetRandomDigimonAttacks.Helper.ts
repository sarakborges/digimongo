import { getDigimonAttacks } from './GetDigimonAttacks.Helper'

import type { DigimonAttackId, DigimonAttackSelection } from '@/Types/Index'

export function getRandomDigimonAttacks(
  attackIds: DigimonAttackId[]
): DigimonAttackSelection {
  const attacks = getDigimonAttacks(attackIds)
  const fastAttacks = attacks.filter((attack) => attack.type === 'fast')
  const chargedAttacks = attacks.filter((attack) => attack.type === 'charged')

  if (fastAttacks.length === 0 || chargedAttacks.length === 0) {
    throw new Error('A Digimon species must define fast and charged attacks.')
  }

  return {
    fastAttack: fastAttacks[Math.floor(Math.random() * fastAttacks.length)],
    chargedAttack:
      chargedAttacks[Math.floor(Math.random() * chargedAttacks.length)]
  }
}
