import { useCallback, useEffect, useMemo, useState } from 'react'

import { useDigitalEncyclopediaStore } from '@/stores/digitalEncyclopedia.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import type {
  DigitalEncyclopediaSortMethod,
  SortDirection
} from '../../../Types'
import { getTextLocale } from '../../Language'
import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'
import { getNextSortDirection } from '../Sorting'

export function useDigitalEncyclopedia() {
  const handleOpenMenu = useGameNavigationStore(
    (state) => state.handleOpenMenu
  )
  const selectedSpeciesId = useDigitalEncyclopediaStore(
    (state) => state.selectedSpeciesId
  )
  const selectSpecies = useDigitalEncyclopediaStore(
    (state) => state.selectSpecies
  )
  const sortMethod = useDigitalEncyclopediaStore((state) => state.sortMethod)
  const setSortMethod = useDigitalEncyclopediaStore(
    (state) => state.setSortMethod
  )
  const reset = useDigitalEncyclopediaStore((state) => state.reset)
  const [viewFormat, setViewFormat] = usePersistentDisplayFormat(
    'digimongo.encyclopedia.display-format'
  )
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending')

  useEffect(() => () => reset(), [reset])

  const allSpeciesList = useMemo(
    () =>
      Object.values(DIGIMON_SPECIES).sort((left, right) => {
        const leftValue =
          sortMethod === 'stage'
            ? left.stage
            : sortMethod === 'attribute'
              ? left.attribute
              : left.name
        const rightValue =
          sortMethod === 'stage'
            ? right.stage
            : sortMethod === 'attribute'
              ? right.attribute
              : right.name
        const comparison = leftValue.localeCompare(
          rightValue,
          getTextLocale(),
          { numeric: true, sensitivity: 'base' }
        )

        return sortDirection === 'ascending' ? comparison : -comparison
      }),
    [sortDirection, sortMethod]
  )
  const selectedSpecies = selectedSpeciesId
    ? DIGIMON_SPECIES[selectedSpeciesId]
    : undefined
  const handleBack = useCallback(() => {
    if (selectedSpecies) {
      selectSpecies(null)
      return
    }

    handleOpenMenu()
  }, [handleOpenMenu, selectSpecies, selectedSpecies])
  const handleSortChange = useCallback(
    (method: DigitalEncyclopediaSortMethod) => {
      setSortDirection((current) =>
        getNextSortDirection(sortMethod, current, method)
      )
      setSortMethod(method)
    },
    [setSortMethod, sortMethod]
  )

  return {
    selectedSpecies,
    allSpeciesList,
    viewFormat,
    setViewFormat,
    sortMethod,
    sortDirection,
    handleBack,
    handleSortChange
  }
}
