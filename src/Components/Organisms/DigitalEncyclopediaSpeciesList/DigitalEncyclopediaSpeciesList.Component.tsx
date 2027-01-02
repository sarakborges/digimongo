import type { DigitalEncyclopediaSpeciesListProps } from './DigitalEncyclopediaSpeciesList.Type'
import { useDigitalEncyclopediaStore } from '@/Stores/DigitalEncyclopedia.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTexts } from '@/Helpers/Language/Index'
import { useDigitalEncyclopediaSpeciesList } from '@/Helpers/Systems/Encyclopedia/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'

import './DigitalEncyclopediaSpeciesList.Style.css'

export function DigitalEncyclopediaSpeciesList({
  allSpeciesList
}: DigitalEncyclopediaSpeciesListProps) {
  const selectSpecies = useDigitalEncyclopediaStore(
    (state) => state.selectSpecies
  )
  const selectedSpeciesId = useDigitalEncyclopediaStore(
    (state) => state.selectedSpeciesId
  )
  const selectedSpecies = selectedSpeciesId
    ? DIGIMON_SPECIES[selectedSpeciesId]
    : undefined
  const { searchTerm, setSearchTerm, speciesList, groups, viewFormat } =
    useDigitalEncyclopediaSpeciesList(allSpeciesList)

  return (
    <div hidden={Boolean(selectedSpecies)}>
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
          <div className="digital-encyclopedia-species-list-empty">
            <h2 data-slot="title">
              {getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}
            </h2>
            <p data-slot="description">
              {getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}
            </p>
          </div>
        )}
      </ContentPanel>
    </div>
  )
}
