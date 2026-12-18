import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'

import { getTexts } from '../../../../Helpers/Language'
import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'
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
    allSpeciesList,
    handleBack,
    handleSearchChange,
    handleSelectSpecies
  } = useDigitalEncyclopedia(speciesById, onBack)

  const selectedIndex = selectedSpecies
    ? allSpeciesList.findIndex((species) => species.id === selectedSpecies.id)
    : -1
  const previousSpecies =
    selectedIndex > 0 ? allSpeciesList[selectedIndex - 1] : undefined
  const nextSpecies =
    selectedIndex >= 0 && selectedIndex < allSpeciesList.length - 1
      ? allSpeciesList[selectedIndex + 1]
      : undefined
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: previousSpecies !== undefined,
    canNavigateNext: nextSpecies !== undefined,
    onNavigate: (direction) => {
      const targetSpecies = allSpeciesList[selectedIndex + direction]
      if (targetSpecies) handleSelectSpecies(targetSpecies.id)
    }
  })

  return (
    <section
      className="digital-encyclopedia-screen game-screen-surface"
      aria-label={getTexts('GAME_ENCYCLOPEDIA_SCREEN_LABEL')}
    >
      <GameScreenBackButton
        ariaLabel={
          selectedSpecies
            ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
            : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
        }
        onClick={handleBack}
      />

      <div
        key={selectedSpecies?.id ?? 'list'}
        className={
          selectedSpecies
            ? 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-detail'
            : 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-list'
        }
      >
        {selectedSpecies ? (
          <div
            className="digital-encyclopedia-screen-detail-carousel"
            onPointerDown={carousel.handlePointerDown}
            onPointerMove={carousel.handlePointerMove}
            onPointerUp={carousel.handlePointerUp}
            onPointerCancel={carousel.handlePointerCancel}
          >
            {previousSpecies && (
              <div
                className={[
                  'digital-encyclopedia-screen-detail-page',
                  'digital-encyclopedia-screen-detail-page-previous',
                  carousel.interactionClass
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={carousel.pageStyle}
                aria-hidden="true"
              >
                <DigitalEncyclopediaDetail species={previousSpecies} />
              </div>
            )}
            <div
              className={[
                'digital-encyclopedia-screen-detail-page',
                'digital-encyclopedia-screen-detail-page-current',
                carousel.interactionClass
              ]
                .filter(Boolean)
                .join(' ')}
              style={carousel.pageStyle}
              onTransitionEnd={carousel.handleTransitionEnd}
            >
              <DigitalEncyclopediaDetail species={selectedSpecies} />
            </div>
            {nextSpecies && (
              <div
                className={[
                  'digital-encyclopedia-screen-detail-page',
                  'digital-encyclopedia-screen-detail-page-next',
                  carousel.interactionClass
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={carousel.pageStyle}
                aria-hidden="true"
              >
                <DigitalEncyclopediaDetail species={nextSpecies} />
              </div>
            )}
          </div>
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
