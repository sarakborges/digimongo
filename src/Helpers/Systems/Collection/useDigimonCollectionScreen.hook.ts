import { useCallback, useEffect, useMemo, useState } from 'react'

import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../Types'
import { getDigimonCp, getDigimonDisplayName } from '../../Digimon'
import { getTextLocale, getTexts } from '../../Language'
import { getNextSortDirection } from '../Sorting'
import { getDigimonStageIndex } from './getDigimonStageIndex.helper'
import { getDigimonCollectionSortLabel } from './getDigimonCollectionSortLabel.helper'
import type { UseDigimonCollectionScreenProps } from './useDigimonCollectionScreen.type'

export function useDigimonCollectionScreen({
  collection,
  speciesById,
  sortPreferences,
  onVisibleDigimonIdsChange,
  onSortPreferencesChange
}: UseDigimonCollectionScreenProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [displayFormat, setDisplayFormat] = useState<'table' | 'list'>('table')
  const [activeTab, setActiveTab] = useState<'digimons' | 'digitamas'>(
    'digimons'
  )
  const [sortMethod, setSortMethod] = useState<DigimonCollectionSortMethod>(
    sortPreferences?.method ?? 'recent'
  )
  const [sortDirection, setSortDirection] =
    useState<DigimonCollectionSortDirection>(
      sortPreferences?.direction ??
        (sortPreferences?.method === 'name' || sortPreferences?.method === 'stage'
          ? 'ascending'
          : 'descending')
    )

  const visibleDigimons = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLocaleLowerCase(getTextLocale())

    return collection
      .filter((digimon) => {
        if (!normalizedSearch) return true

        const species = speciesById[digimon.speciesId]
        const displayName = getDigimonDisplayName(digimon, species)
        const speciesName = species?.name ?? digimon.name

        return (
          displayName
            .toLocaleLowerCase(getTextLocale())
            .includes(normalizedSearch) ||
          speciesName
            .toLocaleLowerCase(getTextLocale())
            .includes(normalizedSearch)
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
              speciesById[left.speciesId]
            ).localeCompare(
              getDigimonDisplayName(right, speciesById[right.speciesId]),
              getTextLocale(),
              { numeric: true, sensitivity: 'base' }
            )
            break
          case 'stage':
            comparison =
              getDigimonStageIndex(speciesById[left.speciesId]?.stage) -
              getDigimonStageIndex(speciesById[right.speciesId]?.stage)
            break
          case 'cp': {
            const leftCp = getDigimonCp(speciesById[left.speciesId], left)
            const rightCp = getDigimonCp(speciesById[right.speciesId], right)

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
  }, [collection, searchTerm, sortDirection, sortMethod, speciesById])

  useEffect(() => {
    onVisibleDigimonIdsChange(visibleDigimons.map((digimon) => digimon.id))
  }, [onVisibleDigimonIdsChange, visibleDigimons])

  const handleSortMethodChange = useCallback(
    async (method: DigimonCollectionSortMethod) => {
      const nextDirection = getNextSortDirection(
        sortMethod,
        sortDirection,
        method,
        method === 'name' || method === 'stage' ? 'ascending' : 'descending'
      )

      try {
        await onSortPreferencesChange({ method, direction: nextDirection })
        setSortMethod(method)
        setSortDirection(nextDirection)
      } catch (error) {
        console.error(
          'Could not save Digimon collection sort preferences.',
          error
        )
      }
    },
    [onSortPreferencesChange, sortDirection, sortMethod]
  )

  return {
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
