import { useCallback, useEffect, useMemo, useState } from 'react'

import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod,
  DigimonSpecies
} from '../../../Types'
import { getDigimonCp, getDigimonDisplayName } from '../../Digimon'
import { getTextLocale, getTexts } from '../../Language'

type UseDigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  sortPreferences?: DigimonCollectionSort
  onVisibleDigimonIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (
    preferences: DigimonCollectionSort
  ) => void | Promise<void>
}

const getSortLabel = (method: DigimonCollectionSortMethod) => {
  switch (method) {
    case 'recent':
      return getTexts('GAME_COLLECTION_SORT_RECENT')
    case 'name':
      return getTexts('GAME_COLLECTION_SORT_NAME')
    case 'cp':
      return getTexts('GAME_COLLECTION_SORT_CP')
  }
}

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
        (sortPreferences?.method === 'name' ? 'ascending' : 'descending')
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
      const nextDirection =
        method === sortMethod
          ? sortDirection === 'ascending'
            ? 'descending'
            : 'ascending'
          : method === 'name'
            ? 'ascending'
            : 'descending'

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
    sortLabel: getSortLabel(sortMethod),
    sortDirectionLabel:
      sortDirection === 'ascending'
        ? getTexts('GAME_COLLECTION_SORT_ASCENDING')
        : getTexts('GAME_COLLECTION_SORT_DESCENDING'),
    handleSortMethodChange
  }
}
