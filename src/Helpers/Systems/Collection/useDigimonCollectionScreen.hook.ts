import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { AnimationEvent } from 'react'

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
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [sortMenuClosing, setSortMenuClosing] = useState(false)
  const sortMenuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!sortMenuOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) {
        return
      }

      if (!sortMenuRef.current?.contains(event.target)) {
        setSortMenuClosing(true)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSortMenuClosing(true)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [sortMenuOpen])

  const visibleDigimons = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLocaleLowerCase(getTextLocale())

    return collection
      .filter((digimon) => {
        if (!normalizedSearch) {
          return true
        }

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
  const handleSortMenuAnimationEnd = useCallback(
    (event: AnimationEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget || !sortMenuClosing) {
        return
      }

      setSortMenuOpen(false)
      setSortMenuClosing(false)
    },
    [sortMenuClosing]
  )

  return {
    searchTerm,
    setSearchTerm,
    displayFormat,
    toggleDisplayFormat: () =>
      setDisplayFormat((current) => (current === 'table' ? 'list' : 'table')),
    activeTab,
    setActiveTab,
    sortMethod,
    sortDirection,
    sortMenuOpen,
    sortMenuClosing,
    sortMenuRef,
    visibleDigimons,
    sortLabel: getSortLabel(sortMethod),
    sortDirectionLabel:
      sortDirection === 'ascending'
        ? getTexts('GAME_COLLECTION_SORT_ASCENDING')
        : getTexts('GAME_COLLECTION_SORT_DESCENDING'),
    handleSortMethodChange,
    handleSortMenuAnimationEnd,
    setSortMenuOpen,
    setSortMenuClosing
  }
}
