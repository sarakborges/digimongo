import type { DigimonAttack } from '../../Types'

import { DIGIMON_ATTACKS } from '../../GameData/Attacks'
import referenceAttackCatalog from '../../GameData/Catalogs/reference-attacks.json'

type ReferenceAttackMetadata = Pick<
  DigimonAttack,
  'element' | 'damage' | 'cooldown'
>

const referenceAttacks = referenceAttackCatalog as Record<
  string,
  ReferenceAttackMetadata
>

function normalizeAttackName(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

const combatAttacksByName = new Map<string, DigimonAttack>()

Object.values(DIGIMON_ATTACKS).forEach((attack) => {
  const key = normalizeAttackName(attack.name)

  if (!combatAttacksByName.has(key)) {
    combatAttacksByName.set(key, attack)
  }
})

export function getDigimonReferenceAttacks(names: string[]) {
  return names.map((name) => {
    const key = normalizeAttackName(name)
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
