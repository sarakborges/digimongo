import { useQuery } from '@tanstack/react-query'

import { getPlayerCloudStateQueryOptions } from './playerCloudStore.helper'

export function usePlayerCloudState() {
  return useQuery(getPlayerCloudStateQueryOptions())
}
