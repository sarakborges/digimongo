import type { DigimonAttack, DigimonAttackId } from '../../Types'

import { DIGIMON_ATTACKS } from '../../GameData/Attacks'

export function getDigimonAttacks(
  attackIds: DigimonAttackId[]
): DigimonAttack[] {
  return attackIds.map((attackId) => DIGIMON_ATTACKS[attackId])
}
