import { useMemo } from 'react'

import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonDisplayName } from '@/Helpers/Digimon/Index'
import { usePlayerCollectionData } from '@/Helpers/Systems/Collection/Index'

export function useDigimonDetailsPages() {
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )
  const visibleDigimonIds = useDigimonCollectionStore(
    (state) => state.visibleDigimonIds
  )
  const collection = usePlayerCollectionData()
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

  if (!selectedDigimon) {
    throw new Error('DigimonDetailsScreen requires an active Digimon page')
  }

  return {
    digimon: selectedDigimon,
    displayName: getDigimonDisplayName(
      selectedDigimon,
      DIGIMON_SPECIES[selectedDigimon.speciesId]
    ),
    pages,
    activeIndex: previousDigimon ? 1 : 0
  }
}
