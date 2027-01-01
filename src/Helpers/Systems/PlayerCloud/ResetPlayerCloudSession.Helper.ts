import { handlePlayerCloudOnline } from './HandlePlayerCloudOnline.Helper'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.Constants'
import { playerCloudSessionState } from './PlayerCloudSession.State'
import { resetPlayerCloudPersistence } from './ResetPlayerCloudPersistence.Helper'

import { queryClient } from '@/Helpers/Systems/Query/QueryClient.Helper'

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
