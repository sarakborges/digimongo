import type { PlayerProfile } from '../../../Types'

export type EditablePlayerProfile = Partial<
  Pick<PlayerProfile, 'name' | 'seenPages' | 'digimonCollectionSort'>
>

export type PendingPlayerCloudPatch = { profile?: EditablePlayerProfile }

export type PlayerCloudPersistenceState = {
  pendingPatch: PendingPlayerCloudPatch
  savePromise: Promise<void> | null
  retryTimeout: number | null
  retrySessionVersion: number | null
  batchDepth: number
  sessionVersion: number
}
