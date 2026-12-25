import type { PlayerCloudState } from './playerCloudStore.helper'
import { getPlayerCloudStateQueryOptions } from './playerCloudStore.helper'
import { useQuery } from '@tanstack/react-query'

export function usePlayerCloudState<Select = PlayerCloudState>(
  select?: (state: PlayerCloudState) => Select
) {
  return useQuery({
    ...getPlayerCloudStateQueryOptions(),
    ...(select ? { select } : {})
  })
}
