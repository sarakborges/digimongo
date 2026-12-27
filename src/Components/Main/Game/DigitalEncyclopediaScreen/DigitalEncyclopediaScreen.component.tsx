import { getTexts } from '@/Helpers/Language'
import { useDigitalEncyclopedia } from '@/Helpers/Systems/Encyclopedia'

import '@/Components/Main/Game/DigitalEncyclopediaScreen/DigitalEncyclopediaScreen.style.css'
import type { DigitalEncyclopediaScreenProps } from '@/Components/Main/Game/DigitalEncyclopediaScreen/DigitalEncyclopediaScreen.type'
import { DigitalEncyclopediaScreenContent } from '@/Components/Main/Game/DigitalEncyclopediaScreenContent'
import { DigitalEncyclopediaScreenControls } from '@/Components/Main/Game/DigitalEncyclopediaScreenControls'
import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'

export function DigitalEncyclopediaScreen({
  speciesById,
  showIntroduction,
  onDismissIntroduction,
  onBack
}: DigitalEncyclopediaScreenProps) {
  const screen = useDigitalEncyclopedia(speciesById, onBack)

  return (
    <GameScreenLayout
      layer="foreground"
      enterAnimation="fade"
      data-screen="digital-encyclopedia"
      data-details-open={screen.selectedSpecies ? 'true' : undefined}
      aria-label={getTexts('GAME_ENCYCLOPEDIA_SCREEN_LABEL')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={
            screen.selectedSpecies
              ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
              : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
          }
          onClick={screen.handleBack}
        />
      }
      controls={
        !screen.selectedSpecies && !showIntroduction ? (
          <DigitalEncyclopediaScreenControls
            format={screen.viewFormat}
            sortMethod={screen.sortMethod}
            sortDirection={screen.sortDirection}
            onFormatChange={screen.setViewFormat}
            onSortChange={screen.handleSortChange}
          />
        ) : null
      }
    >
      <DigitalEncyclopediaScreenContent
        allSpeciesList={screen.allSpeciesList}
        speciesById={speciesById}
        selectedSpecies={screen.selectedSpecies}
        speciesList={screen.speciesList}
        sortMethod={screen.sortMethod}
        searchTerm={screen.searchTerm}
        viewFormat={screen.viewFormat}
        onSearchChange={screen.handleSearchChange}
        onSelectSpecies={screen.handleSelectSpecies}
      />
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_TITLE')}
          description={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </GameScreenLayout>
  )
}
