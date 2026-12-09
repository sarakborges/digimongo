import { Button } from '../../../../DesignSystem/Button'
import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { FaArrowLeft, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { useDigitalEncyclopedia } from '../../../../Helpers/Systems/Encyclopedia'

import './DigitalEncyclopediaScreen.style.css'

type DigitalEncyclopediaScreenProps = {
  speciesById: Record<string, DigimonSpecies>
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onBack: () => void
}

export function DigitalEncyclopediaScreen({
  speciesById,
  showIntroduction,
  onDismissIntroduction,
  onBack
}: DigitalEncyclopediaScreenProps) {
  const {
    searchTerm,
    selectedSpecies,
    speciesList,
    handleBack,
    handleSearchChange,
    handleSelectSpecies
  } = useDigitalEncyclopedia(speciesById, onBack)

  return (
    <section
      className="digital-encyclopedia-screen game-screen-surface"
      aria-label={getTexts('GAME_ENCYCLOPEDIA_SCREEN_LABEL')}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={
          selectedSpecies
            ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
            : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
        }
        title={
          selectedSpecies
            ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
            : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
        }
        onClick={handleBack}
      >
        {selectedSpecies ? (
          <FaArrowLeft aria-hidden="true" />
        ) : (
          <FaXmark aria-hidden="true" />
        )}
      </Button>

      <div
        key={selectedSpecies?.id ?? 'list'}
        className={
          selectedSpecies
            ? 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-detail'
            : 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-list'
        }
      >
        {selectedSpecies ? (
          <DigitalEncyclopediaDetail species={selectedSpecies} />
        ) : (
          <DigitalEncyclopediaList
            speciesList={speciesList}
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            onSelectSpecies={handleSelectSpecies}
          />
        )}
      </div>
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_TITLE')}
          description={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </section>
  )
}
