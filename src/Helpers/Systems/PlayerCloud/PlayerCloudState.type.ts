import type {
  PlayerDigitama,
  PlayerFriendsState,
  PlayerInventoryItem,
  SpawnPlayerState
} from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/StoredCapturedDigimon.Type'
import type { StoredPlayerProfile } from '../Profile/StoredPlayerProfile.Type'

type PlayerInventoryStatus = 'loading' | 'ready' | 'error'

export type PlayerCloudState = {
  profile: StoredPlayerProfile | null
  collection: StoredCapturedDigimon[]
  digitamas: PlayerDigitama[]
  inventory: PlayerInventoryItem[]
  inventoryStatus: PlayerInventoryStatus
  spawnState: SpawnPlayerState
  friends: PlayerFriendsState | null
}
