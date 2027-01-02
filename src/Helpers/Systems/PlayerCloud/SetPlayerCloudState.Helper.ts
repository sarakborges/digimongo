import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.Constants'
import type { PlayerCloudState } from './PlayerCloudState.Type'

import { queryClient } from '@/Helpers/Systems/Query/QueryClient.Helper'

export function setPlayerCloudState(state: PlayerCloudState): void {
  queryClient.setQueryData(PLAYER_CLOUD_STATE_QUERY_KEY, state)
}
