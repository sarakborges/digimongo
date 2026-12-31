import { queryClient } from '../Query/queryClient.helper'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.constants'
import { handlePlayerCloudOnline } from './handlePlayerCloudOnline.helper'
import { playerCloudSessionState } from './playerCloudSession.state'
import { resetPlayerCloudPersistence } from './resetPlayerCloudPersistence.helper'

export function resetPlayerCloudSession(): void {
  if (typeof window !== 'undefined') {
    window.removeEventListener('online', handlePlayerCloudOnline)
  }

  playerCloudSessionState.sessionVersion += 1
  resetPlayerCloudPersistence()
  queryClient.removeQueries({
    queryKey: PLAYER_CLOUD_STATE_QUERY_KEY,
    exact: true
  })
  playerCloudSessionState.initializationPromise = null
  playerCloudSessionState.initialWorldSnapshot = null
}
