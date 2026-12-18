import { getPlayerCloudStateQueryOptions } from './playerCloudStore.helper'
import { useQuery } from '@tanstack/react-query'

export function usePlayerCloudState() {
  return useQuery(getPlayerCloudStateQueryOptions())
}
