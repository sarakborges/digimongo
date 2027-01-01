import { useCallback, useEffect, useMemo, useState } from 'react'

import type { DigimonCollectionSortMethod } from '../../../Types'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getDigimonCp, getDigimonDisplayName } from '../../Digimon'
import { getTextLocale } from '../../Language'
import { getDigimonCollectionSortDefaultDirection } from '../Profile/GetDigimonCollectionSortDefaultDirection.Helper'
import { usePlayerProfile } from '../Profile'
import { getNextSortDirection } from '../Sorting/Index'
import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { getDigimonStageIndex } from './GetDigimonStageIndex.Helper'
import { usePlayerCollectionData } from './UsePlayerCollectionData.Hook'
import { usePersistentDigimonCollectionSort } from './UsePersistentDigimonCollectionSort.Hook'

export function useDigimonCollectionScreen() {
  const collection = usePlayerCollectionData()
  const { profile } = usePlayerProfile()
  const setVisibleDigimonIds = useDigimonCollectionStore(
    (state) => state.setVisibleDigimonIds
  )
  const displayFormat = useDigimonCollectionStore(
    (state) => state.displayFormat
  )
  const setDisplayFormat = useDigimonCollectionStore(
    (state) => state.setDisplayFormat
  )
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState<'digimons' | 'digitamas'>(
    'digimons'
  )
  const [sort, setSort] = usePersistentDigimonCollectionSort(
    profile?.digimonCollectionSort ?? {
      method: 'recent',
      direction: 'descending'
    }
  )
  const { method: sortMethod, direction: sortDirection } = sort
  const locale = getTextLocale()

  const visibleDigimons = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)

    return collection
      .filter((digimon) => {
        if (!normalizedSearch) return true

        const species = DIGIMON_SPECIES[digimon.speciesId]
        const displayName = getDigimonDisplayName(digimon, species)
        const speciesName = species?.name ?? digimon.name

        return (
          displayName.toLocaleLowerCase(locale).includes(normalizedSearch) ||
          speciesName.toLocaleLowerCase(locale).includes(normalizedSearch)
        )
      })
      .sort((left, right) => {
        let comparison = 0

        switch (sortMethod) {
          case 'recent':
            comparison = left.capturedAt - right.capturedAt
            break
          case 'name':
            comparison = getDigimonDisplayName(
              left,
              DIGIMON_SPECIES[left.speciesId]
            ).localeCompare(
              getDigimonDisplayName(right, DIGIMON_SPECIES[right.speciesId]),
              locale,
              { numeric: true, sensitivity: 'base' }
            )
            break
          case 'stage':
            comparison =
              getDigimonStageIndex(DIGIMON_SPECIES[left.speciesId]?.stage) -
              getDigimonStageIndex(DIGIMON_SPECIES[right.speciesId]?.stage)
            break
          case 'cp': {
            const leftCp = getDigimonCp(
              DIGIMON_SPECIES[left.speciesId],
              left
            )
            const rightCp = getDigimonCp(
              DIGIMON_SPECIES[right.speciesId],
              right
            )

            if ((leftCp === null) !== (rightCp === null)) {
              return leftCp === null ? 1 : -1
            }

            comparison = (leftCp ?? 0) - (rightCp ?? 0)
            break
          }
        }

        if (comparison === 0 && sortMethod !== 'recent') {
          return right.capturedAt - left.capturedAt
        }

        return sortDirection === 'ascending' ? comparison : -comparison
      })
  }, [collection, locale, searchTerm, sortDirection, sortMethod])

  useEffect(() => {
    setVisibleDigimonIds(visibleDigimons.map((digimon) => digimon.id))
  }, [setVisibleDigimonIds, visibleDigimons])

  const handleSortMethodChange = useCallback(
    (method: DigimonCollectionSortMethod) => {
      const direction = getNextSortDirection(
        sortMethod,
        sortDirection,
        method,
        getDigimonCollectionSortDefaultDirection(method)
      )

      setSort({ method, direction })
    },
    [setSort, sortDirection, sortMethod]
  )

  return {
    collectionCount: collection.length,
    searchTerm,
    setSearchTerm,
    displayFormat,
    setDisplayFormat,
    activeTab,
    setActiveTab,
    sortMethod,
    sortDirection,
    visibleDigimons,
    handleSortMethodChange
  }
}
