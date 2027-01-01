import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.Constants'
import type { PlayerCloudState } from './PlayerCloudState.Type'

import { queryClient } from '@/Helpers/Systems/Query/QueryClient.Helper'

export function getPlayerCloudState(): PlayerCloudState | null {
  return (
    queryClient.getQueryData<PlayerCloudState>(PLAYER_CLOUD_STATE_QUERY_KEY) ??
    null
  )
}
