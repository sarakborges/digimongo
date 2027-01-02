import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { PLAYER_CLOUD_STATE_QUERY_KEY } from './PlayerCloud.Constants'
import { requirePlayerCloudState } from './RequirePlayerCloudState.Helper'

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
