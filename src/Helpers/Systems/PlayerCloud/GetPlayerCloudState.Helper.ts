import { queryClient } from '../Query/queryClient.helper'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.constants'
import type { PlayerCloudState } from './PlayerCloudState.type'

export function getPlayerCloudState(): PlayerCloudState | null {
  return (
    queryClient.getQueryData<PlayerCloudState>(PLAYER_CLOUD_STATE_QUERY_KEY) ??
    null
  )
}
