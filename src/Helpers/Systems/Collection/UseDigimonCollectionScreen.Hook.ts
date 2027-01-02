import { useCallback, useEffect, useMemo, useState } from 'react'

import { getDigimonCollectionSortGroupLabel } from './GetDigimonCollectionSortGroupLabel.Helper'
import { getDigimonCollectionSortOptions } from './GetDigimonCollectionSortOptions.Helper'
import { getDigimonCollectionTabOptions } from './GetDigimonCollectionTabOptions.Helper'
import { getVisibleDigimons } from './GetVisibleDigimons.Helper'
import { usePersistentDigimonCollectionSort } from './UsePersistentDigimonCollectionSort.Hook'
import { usePlayerCollectionData } from './UsePlayerCollectionData.Hook'
import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import type { DigimonCollectionSortMethod } from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTextLocale } from '@/Helpers/Language/Index'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas/Index'
import { getDigimonCollectionSortDefaultDirection } from '@/Helpers/Systems/Profile/GetDigimonCollectionSortDefaultDirection.Helper'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'
import {
  getNextSortDirection,
  groupSortedItems
} from '@/Helpers/Systems/Sorting/Index'

export function useDigimonCollectionScreen() {
  const collection = usePlayerCollectionData()
  const { digitamas } = usePlayerDigitamas()
  const { profile } = usePlayerProfile()
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const handleBackToMenu = useGameNavigationStore(
    (state) => state.handleBackToMenu
  )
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
  const tabs = getDigimonCollectionTabOptions(
    collection.length,
    digitamas.length
  )
  const sortOptions = getDigimonCollectionSortOptions()
  const locale = getTextLocale()

  const visibleDigimons = useMemo(
    () =>
      getVisibleDigimons(
        collection,
        searchTerm,
        locale,
        sortMethod,
        sortDirection
      ),
    [collection, locale, searchTerm, sortDirection, sortMethod]
  )

  useEffect(() => {
    setVisibleDigimonIds(visibleDigimons.map((digimon) => digimon.id))
  }, [setVisibleDigimonIds, visibleDigimons])

  const groups = useMemo(
    () =>
      groupSortedItems(visibleDigimons, (digimon) =>
        getDigimonCollectionSortGroupLabel(
          digimon,
          DIGIMON_SPECIES[digimon.speciesId],
          sortMethod,
          locale
        )
      ),
    [locale, sortMethod, visibleDigimons]
  )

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
    isVisible: activeGameScreen !== 'details',
    handleBackToMenu,
    collectionCount: collection.length,
    digitamas,
    tabs,
    sortOptions,
    searchTerm,
    setSearchTerm,
    displayFormat,
    setDisplayFormat,
    activeTab,
    setActiveTab,
    sortMethod,
    sortDirection,
    groups,
    handleSortMethodChange
  }
}
