import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'
import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'
import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'
import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '../../../Constants/Spawns.constants'

export function clearLegacyPlayerStorage(): void {
  window.localStorage.removeItem(PLAYER_PROFILE_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_COLLECTION_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_DIGITAMAS_STORAGE_KEY)
  window.localStorage.removeItem(SPAWN_PLAYER_STATE_STORAGE_KEY)
}
