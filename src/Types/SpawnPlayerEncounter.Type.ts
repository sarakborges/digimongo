import type { DigimonEncounter } from './DigimonEncounter.Type'

export type SpawnPlayerEncounter = {
  encounter: Omit<DigimonEncounter, 'fastAttack' | 'chargedAttack'> & {
    fastAttackId: string
    chargedAttackId: string
  }
  expiresAt: number
}
