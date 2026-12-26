import { queryClient } from '../Query/queryClient.helper'
import type { PlayerCloudState } from './PlayerCloudState.type'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.constants'

export function setPlayerCloudState(state: PlayerCloudState): void {
  queryClient.setQueryData(PLAYER_CLOUD_STATE_QUERY_KEY, state)
}
