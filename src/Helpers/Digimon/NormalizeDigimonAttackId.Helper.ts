import { DIGIMON_ATTACKS } from '@/GameData/Attacks/Index'

import type { DigimonAttackId, DigimonAttackType } from '@/Types/Index'

export function normalizeDigimonAttackId(
  attackId: string,
  type: DigimonAttackType
): DigimonAttackId | null {
  if (attackId === 'san-no-awa' || attackId === 'tackle') {
    return `${attackId}-${type}` as DigimonAttackId
  }

  return Object.prototype.hasOwnProperty.call(DIGIMON_ATTACKS, attackId)
    ? (attackId as DigimonAttackId)
    : null
}
