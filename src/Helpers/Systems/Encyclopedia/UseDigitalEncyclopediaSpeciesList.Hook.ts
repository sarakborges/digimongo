import { useMemo, useState } from 'react'

import { getDigitalEncyclopediaSortGroupLabel } from './GetDigitalEncyclopediaSortGroupLabel.Helper'
import { useDigitalEncyclopediaStore } from '@/Stores/DigitalEncyclopedia.Store'

import type { DigimonSpecies } from '@/Types/Index'

import { getTextLocale } from '@/Helpers/Language/Index'
import { matchesSearchTerm } from '@/Helpers/Search/MatchesSearchTerm.Helper'
import { groupSortedItems } from '@/Helpers/Systems/Sorting/Index'

export function useDigitalEncyclopediaSpeciesList(
  allSpeciesList: DigimonSpecies[]
) {
  const sortMethod = useDigitalEncyclopediaStore((state) => state.sortMethod)
  const viewFormat = useDigitalEncyclopediaStore((state) => state.viewFormat)
  const [searchTerm, setSearchTerm] = useState('')
  const locale = getTextLocale()
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)
  const speciesList = useMemo(() => {
    if (!normalizedSearch) return allSpeciesList

    return allSpeciesList.filter((species) =>
      matchesSearchTerm(
        [
          species.name,
          species.japaneseName,
          species.stage,
          species.attribute,
          ...species.fields
        ],
        normalizedSearch,
        locale
      )
    )
  }, [allSpeciesList, locale, normalizedSearch])
  const groups = useMemo(
    () =>
      groupSortedItems(speciesList, (species) =>
        getDigitalEncyclopediaSortGroupLabel(species, sortMethod, locale)
      ),
    [locale, sortMethod, speciesList]
  )

  return { searchTerm, setSearchTerm, speciesList, groups, viewFormat }
}
