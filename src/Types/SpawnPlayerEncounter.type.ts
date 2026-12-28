import type { DigimonEncounter } from './DigimonEncounter.type'

export type SpawnPlayerEncounter = {
  encounter: Omit<DigimonEncounter, 'fastAttack' | 'chargedAttack'> & {
    fastAttackId: string
    chargedAttackId: string
  }
  expiresAt: number
}
