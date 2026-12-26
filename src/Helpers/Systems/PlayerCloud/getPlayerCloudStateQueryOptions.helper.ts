import { requirePlayerCloudState } from './requirePlayerCloudState.helper'
import { getPlayerCloudState } from './getPlayerCloudState.helper'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.constants'

export function getPlayerCloudStateQueryOptions() {
  return {
    queryKey: PLAYER_CLOUD_STATE_QUERY_KEY,
    queryFn: requirePlayerCloudState,
    enabled: getPlayerCloudState() !== null,
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnReconnect: false
  } as const
}
