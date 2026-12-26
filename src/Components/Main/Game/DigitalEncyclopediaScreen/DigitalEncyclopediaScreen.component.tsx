import { DigitalEncyclopediaScreenContent } from '../DigitalEncyclopediaScreenContent'
import { DigitalEncyclopediaScreenControls } from '../DigitalEncyclopediaScreenControls'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import type { DigitalEncyclopediaScreenProps } from './DigitalEncyclopediaScreen.type'

import { getTexts } from '../../../../Helpers/Language'
import { useDigitalEncyclopedia } from '../../../../Helpers/Systems/Encyclopedia'

import './DigitalEncyclopediaScreen.style.css'

export function DigitalEncyclopediaScreen({
  speciesById,
  showIntroduction,
  onDismissIntroduction,
  onBack
}: DigitalEncyclopediaScreenProps) {
  const screen = useDigitalEncyclopedia(speciesById, onBack)

  return (
    <GameScreenLayout
      data-screen="digital-encyclopedia"
      enterAnimation="fade"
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
