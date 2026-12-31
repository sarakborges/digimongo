import { useMemo } from 'react'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'

import { readPlayerCollection } from '../Collection/Index'
import { usePlayerCloudState } from '../PlayerCloud'

export function useDigimonDetailsPages() {
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )
  const visibleDigimonIds = useDigimonCollectionStore(
    (state) => state.visibleDigimonIds
  )
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )
  const collection = useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
  const selectedIndex = visibleDigimonIds.indexOf(selectedDigimonId ?? '')
  const selectedDigimon = collection.find(
    (digimon) => digimon.id === selectedDigimonId
  )
  const previousDigimonId =
    selectedIndex > 0 ? visibleDigimonIds[selectedIndex - 1] : null
  const nextDigimonId =
    selectedIndex >= 0 && selectedIndex < visibleDigimonIds.length - 1
      ? visibleDigimonIds[selectedIndex + 1]
      : null
  const previousDigimon = collection.find(
    (digimon) => digimon.id === previousDigimonId
  )
  const nextDigimon = collection.find((digimon) => digimon.id === nextDigimonId)
  const pages = useMemo(
    () =>
      selectedDigimon
        ? [
            ...(previousDigimon ? [previousDigimon] : []),
            selectedDigimon,
            ...(nextDigimon ? [nextDigimon] : [])
          ]
        : [],
    [nextDigimon, previousDigimon, selectedDigimon]
  )

  return {
    pages,
    activeIndex: previousDigimon ? 1 : 0
  }
}
