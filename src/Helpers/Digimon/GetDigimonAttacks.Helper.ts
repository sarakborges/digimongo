import { DIGIMON_ATTACKS } from '@/GameData/Attacks/Index'

import type { DigimonAttack, DigimonAttackId } from '@/Types/Index'

export function getDigimonAttacks(
  attackIds: DigimonAttackId[]
): DigimonAttack[] {
  return attackIds.map((attackId) => DIGIMON_ATTACKS[attackId])
}
