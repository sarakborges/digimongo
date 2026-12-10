import { DIGIMON_ATTACKS } from '../../GameData/Attacks'
import type { DigimonAttack, DigimonAttackId } from '../../Types'

export function getDigimonAttacks(
  attackIds: DigimonAttackId[]
): DigimonAttack[] {
  return attackIds.map((attackId) => DIGIMON_ATTACKS[attackId])
}
