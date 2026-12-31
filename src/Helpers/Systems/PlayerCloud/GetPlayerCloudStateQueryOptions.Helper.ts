import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.constants'
import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { requirePlayerCloudState } from './requirePlayerCloudState.helper'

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
