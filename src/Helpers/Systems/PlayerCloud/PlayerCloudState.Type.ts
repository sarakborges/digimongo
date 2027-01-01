import type {
  PlayerDigitama,
  PlayerFriendsState,
  PlayerInventoryItem,
  SpawnPlayerState
} from '@/Types/Index'

import type { StoredCapturedDigimon } from '@/Helpers/Systems/Collection/StoredCapturedDigimon.Type'
import type { StoredPlayerProfile } from '@/Helpers/Systems/Profile/StoredPlayerProfile.Type'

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
