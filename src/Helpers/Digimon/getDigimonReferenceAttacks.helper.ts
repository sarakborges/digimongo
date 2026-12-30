import { DIGIMON_ATTACKS } from '../../GameData/Attacks'
import referenceAttackCatalog from '../../GameData/Catalogs/reference-attacks.json'
import type { DigimonAttack } from '../../Types'
import { normalizeDigimonAttackName } from './normalizeDigimonAttackName.helper'

type ReferenceAttackMetadata = Pick<
  DigimonAttack,
  'element' | 'damage' | 'cooldown'
>

const referenceAttacks = referenceAttackCatalog as Record<
  string,
  ReferenceAttackMetadata
>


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
    const metadata = combatAttacksByName.get(key) ?? referenceAttacks[key]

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
