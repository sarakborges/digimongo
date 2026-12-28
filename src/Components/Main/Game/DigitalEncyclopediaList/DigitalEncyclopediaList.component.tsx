import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.style.css'
import type { DigitalEncyclopediaListProps } from '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.type'
import { GameDataView } from '@/Components/Main/Game/GameDataView'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'

export function DigitalEncyclopediaList({
  speciesList,
  sortMethod,
  searchTerm,
  viewFormat,
  onSearchChange,
  onSelectSpecies
}: DigitalEncyclopediaListProps) {
  const locale = getTextLocale()

  return (
    <GameScreenContentPanel enterAnimation="slide-in-from-left">
      <HeaderSearch
        id="digital-encyclopedia-search"
        label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
        placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        onChange={onSearchChange}
      />

      {speciesList.length > 0 ? (
        <GameScreenScrollArea>
          <GameDataView
            items={speciesList}
            displayFormat={viewFormat}
            getGroupLabel={(species) =>
              getDigita¶»§q«^