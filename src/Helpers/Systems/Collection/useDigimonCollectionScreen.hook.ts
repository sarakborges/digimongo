import { useCallback, useEffect, useMemo, useState } from 'react'

import type { DigimonCollectionSortMethod } from '../../../Types'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getDigimonCp, getDigimonDisplayName } from '../../Digimon'
import { getTextLocale, getTexts } from '../../Language'
import { usePlayerCloudState } from '../PlayerCloud'
import { usePlayerProfile } from '../Profile'
import { getNextSortDirection } from '../Sorting/Index'
import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { getDigimonCollectionSortLabel } from './getDigimonCollectionSortLabel.helper'
import { getDigimonStageIndex } from './getDigimonStageIndex.helper'
import { readPlayerCollection } from './readPlayerCollection.helper'
import { usePersistentDigimonCollectionSort } from './usePersistentDigimonCollectionSort.hook'

export function useDigimonCollectionScreen() {
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )
  const collection = useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
  const { profile } = usePlayerProfile()
  const setVisibleDigimonIds = useDigimonCollectionStore(
    (state) => state.setVisibleDigimonIds
  )
  const [searchTerm, setSearchTerm] = useState('')
  const [displayFormat, setDisplayFormat] = useState<'table' | 'list'>('table')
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
        method === 'name' || method === 'stage' ? 'ascending' : 'descending'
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
    sortLabel: getDigimonCollectionSortLabel(sortMethod),
    sortDirectionLabel:
      sortDirection === 'ascending'
        ? getTexts('GAME_COLLECTION_SORT_ASCENDING')
        : getTexts('GAME_COLLECTION_SORT_DESCENDING'),
    handleSortMethodChange
  }
}
