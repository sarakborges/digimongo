import { PLAYER_COLLECTION_STORAGE_KEY } from '@/Constants/Collection.Constants'
import { PLAYER_DIGITAMAS_STORAGE_KEY } from '@/Constants/Digitama.Constants'
import { PLAYER_PROFILE_STORAGE_KEY } from '@/Constants/Profile.Constants'
import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '@/Constants/Spawns.Constants'

export function clearLegacyPlayerStorage(): void {
  window.localStorage.removeItem(PLAYER_PROFILE_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_COLLECTION_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_DIGITAMAS_STORAGE_KEY)
  window.localStorage.removeItem(SPAWN_PLAYER_STATE_STORAGE_KEY)
}
