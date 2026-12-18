import { useCallback, useMemo, useState } from 'react'

import type { DigimonSpecies } from '../../../Types'
import { getTextLocale } from '../../Language'

export function useDigitalEncyclopedia(
  speciesById: Record<string, DigimonSpecies>,
  onBack: () => void
) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string | null>(
    null
  )

  const allSpeciesList = useMemo(
    () =>
      Object.values(speciesById).sort((left, right) =>
        left.name.localeCompare(right.name, getTextLocale(), {
          sensitivity: 'base'
        })
      ),
    [speciesById]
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

  return {
    searchTerm,
    selectedSpecies,
    speciesList,
    allSpeciesList,
    handleBack,
    handleSearchChange: setSearchTerm,
    handleSelectSpecies: setSelectedSpeciesId
  }
}
