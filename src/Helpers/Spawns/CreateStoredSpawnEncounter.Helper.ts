import type { DigimonEncounter, SpawnPlayerEncounter } from '@/Types/Index'

export function createStoredSpawnEncounter(
  encounter: DigimonEncounter,
  expiresAt: number
): SpawnPlayerEncounter {
  const { fastAttack, chargedAttack, ...encounterData } = encounter

  return {
    encounter: {
      ...encounterData,
      fastAttackId: fastAttack.id,
      chargedAttackId: chargedAttack.id
    },
    expiresAt
  }
}
