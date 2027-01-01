import { useMemo, useState } from 'react'

import { useDigitalEncyclopediaStore } from '@/stores/digitalEncyclopedia.store'

import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia/Index'
import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { DigimonArtwork } from '@/Components/atoms/DigimonArtwork/Index'
import { DataView } from '@/Components/organisms/DataView/Index'
import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import '@/Components/organisms/DigitalEncyclopediaList/DigitalEncyclopediaList.Style.css'
import type { DigitalEncyclopediaListProps } from '@/Components/organisms/DigitalEncyclopediaList/DigitalEncyclopediaList.Type'

export function DigitalEncyclopediaList({
  allSpeciesList
}: DigitalEncyclopediaListProps) {
  const selectSpecies = useDigitalEncyclopediaStore(
    (state) => state.selectSpecies
  )
  const sortMethod = useDigitalEncyclopediaStore((state) => state.sortMethod)
  const viewFormat = useDigitalEncyclopediaStore((state) => state.viewFormat)
  const [searchTerm, setSearchTerm] = useState('')
  const locale = getTextLocale()
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)
  const speciesList = useMemo(() => {
    if (!normalizedSearch) return allSpeciesList

    return allSpeciesList.filter((species) =>
      [
        species.name,
        species.japaneseName,
        species.stage,
        species.attribute,
        ...species.fields
      ].some((value) =>
        value.toLocaleLowerCase(locale).includes(normalizedSearch)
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

  return (
    <ContentPanel enterAnimation="slide-in-from-left">
      <HeaderSearch
        label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
        placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        onChange={setSearchTerm}
      />

      {speciesList.length > 0 ? (
        <ScrollArea>
          <DataView
            groups={groups}
            displayFormat={viewFormat}
            getPresentation={(species) => ({
              visual: (
                <DigimonArtwork
                  className="data-view-entry-artwork"
                  src={species.image}
                  alt=""
                  loading="lazy"
                  draggable={false}
                />
              ),
              title: species.name,
              meta: species.stage
            })}
            onSelect={(species) => selectSpecies(species.id)}
          />
        </ScrollArea>
      ) : (
        <div className="digital-encyclopedia-screen-empty">
          <h2 data-slot="title">
            {getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}
          </h2>
          <p data-slot="description">
            {getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}
          </p>
        </div>
      )}
    </ContentPanel>
  )
}
