import { useCallback, useMemo, useState } from 'react'

import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod,
  SortDirection
} from '../../../Types'
import { getTextLocale } from '../../Language'
import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'
import { getNextSortDirection } from '../Sorting'

export function useDigitalEncyclopedia(
  speciesById: Record<string, DigimonSpecies>,
  onBack: () => void
) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string | null>(
    null
  )
  const [viewFormat, setViewFormat] = usePersistentDisplayFormat(
    'digimongo.encyclopedia.display-format'
  )
  const [sortMethod, setSortMethod] =
    useState<DigitalEncyclopediaSortMethod>('name')
  const [sortDirection, setSortDirection] =
    useState<SortDirection>('ascending')

  const allSpeciesList = useMemo(
    () =>
      Object.values(speciesById).sort((left, right) => {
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
    [sortDirection, sortMethod, speciesById]
  )
  const speciesList = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLocaleLowerCase(getTextLocale())

    if (!normalizedSearch) return allSpeciesList

    return allSpeciesList.filter((species) =>
      [
        species.name,
        species.japaneseName,
        species.stage,
        species.attribute,
        ...species.fields
      ].some((value) =>
        value.toLocaleLowerCase(getTextLocale()).includes(normalizedSearch)
      )
    )
  }, [allSpeciesList, searchTerm])

  const selectedSpecies = selectedSpeciesId
    ? speciesById[selectedSpeciesId]
    : undefined
  const handleBack = useCallback(() => {
    if (selectedSpecies) {
      setSelectedSpeciesId(null)
      return
    }

    onBack()
  }, [onBack, selectedSpecies])
  const handleSortChange = useCallback(
    (method: DigitalEncyclopediaSortMethod) => {
      setSortDirection((current) =>
        getNextSortDirection(sortMethod, current, method)
      )
      setSortMethod(method)
    },
    [sortMethod]
  )

  return {
    searchTerm,
    selectedSpecies,
    speciesList,
    allSpeciesList,
    viewFormat,
    setViewFormat,
    sortMethod,
    sortDirection,
    handleBack,
    handleSearchChange: setSearchTerm,
    handleSelectSpecies: setSelectedSpeciesId,
    handleSortChange
  }
}
