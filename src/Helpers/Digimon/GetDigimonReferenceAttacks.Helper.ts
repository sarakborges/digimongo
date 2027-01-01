import { normalizeDigimonAttackName } from './NormalizeDigimonAttackName.Helper'
import { DIGIMON_ATTACKS } from '@/GameData/Attacks/Index'
import { DIGIMON_REFERENCE_ATTACKS } from '@/GameData/ReferenceAttacks/Index'

import type { DigimonAttack } from '@/Types/Index'

const combatAttacksByName = new Map<string, DigimonAttack>()

Object.values(DIGIMON_ATTACKS).forEach((attack) => {
  const key = normalizeDigimonAttackName(attack.name)

  if (!combatAttacksByName.has(key)) {
    combatAttacksByName.set(key, attack)
  }
})

export function getDigimonReferenceAttacks(names: string[]) {
  return names.map((name) => {
    const key = normalizeDigimonAttackName(name)
    const metadata =
      combatAttacksByName.get(key) ?? DIGIMON_REFERENCE_ATTACKS[key]

    if (!metadata) {
      throw new Error(`Missing metadata for reference attack: ${name}`)
    }

    return {
      name,
      element: metadata.element,
      damage: metadata.damage,
      cooldown: metadata.cooldown
    }
  })
}
