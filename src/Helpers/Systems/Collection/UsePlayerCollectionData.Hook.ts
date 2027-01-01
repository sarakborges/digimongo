import { useMemo } from 'react'

import { readPlayerCollection } from './ReadPlayerCollection.Helper'

import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'

export function usePlayerCollectionData() {
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )

  return useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
}
