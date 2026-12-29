import { useCallback, useMemo, useState } from 'react'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import type {
  DigitalEncyclopediaSortMethod,
  SortDirection
} from '../../../Types'
import { getTextLocale } from '../../Language'
import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'
import { getNextSortDirection } from '../Sorting'

export function useDigitalEncyclopedia(onBack: () => void) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string | null>(
    null
  )
  const [viewFormat, setViewFormat] = usePersistentDisplayFormat(
    'digimongo.encyclopedia.display-format'
  )
  const [sortMethod, setSortMethod] =
    useState<DigitalEncyclopediaSortMethod>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending')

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
    ? DIGIMON_SPECIES[selectedSpeciesId]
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
