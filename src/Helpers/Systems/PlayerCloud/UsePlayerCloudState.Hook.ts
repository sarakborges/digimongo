import type { PlayerCloudState } from './PlayerCloudState.Type'
import { getPlayerCloudStateQueryOptions } from './PlayerCloudStore.Helper'
import { useQuery } from '@tanstack/react-query'

export function usePlayerCloudState<Select = PlayerCloudState>(
  select?: (state: PlayerCloudState) => Select
) {
  return useQuery({
    ...getPlayerCloudStateQueryOptions(),
    ...(select ? { select } : {})
  })
}
