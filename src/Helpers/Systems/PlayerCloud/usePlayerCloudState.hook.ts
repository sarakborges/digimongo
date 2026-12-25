import { useQuery } from '@tanstack/react-query'

import type { PlayerCloudState } from './playerCloudStore.helper'
import { getPlayerCloudStateQueryOptions } from './playerCloudStore.helper'

export function usePlayerCloudState<Select = PlayerCloudState>(
  select?: (state: PlayerCloudState) => Select
) {
  return useQuery({
    ...getPlayerCloudStateQueryOptions(),
    ...(select ? { select } : {})
  })
}
