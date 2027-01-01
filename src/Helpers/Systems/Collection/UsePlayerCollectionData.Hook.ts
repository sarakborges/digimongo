import { useMemo } from 'react'

import { usePlayerCloudState } from '../PlayerCloud/Index'
import { readPlayerCollection } from './ReadPlayerCollection.Helper'

export function usePlayerCollectionData() {
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )

  return useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
}
