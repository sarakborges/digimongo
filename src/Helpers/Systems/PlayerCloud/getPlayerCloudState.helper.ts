import { queryClient } from '../Query/queryClient.helper'
import type { PlayerCloudState } from './PlayerCloudState.type'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.constants'

export function getPlayerCloudState(): PlayerCloudState | null {
  return (
    queryClient.getQueryData<PlayerCloudState>(PLAYER_CLOUD_STATE_QUERY_KEY) ??
    null
  )
}
