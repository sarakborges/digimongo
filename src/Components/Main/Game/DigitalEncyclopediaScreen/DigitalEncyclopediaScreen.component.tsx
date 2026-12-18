import type { DigimonSpecies } from '../../../../Types'
import { GameListControls } from '../../../../DesignSystem/GameListControls'
import { FaArrowDownAZ, FaLayerGroup, FaShieldHalved } from 'react-icons/fa6'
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
  const screen = useDigitalEncyclopedia(speciesById, onBack)
  const sortOptions = [
    {
      value: 'name',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'stage',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_STAGE'),
      icon: <FaLayerGroup aria-hidden="true" />
    },
    {
      value: 'attribute',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_ATTRIBUTE'),
      icon: <FaShieldHalved aria-hidden="true" />
    }
  ]
  const sortLabel =
    sortOptions.find((option) => option.value === screen.sortMethod)?.label ??
    getTexts('GAME_ENCYCLOPEDIA_SORT_NAME')
  const sortDirectionLabel = getTexts(
    screen.sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  )
  const selectedIndex = screen.selectedSpecies
    ? screen.allSpeciesList.findIndex(
        (species) => species.id === screen.selectedSpecies?.id
      )
    : -1
  const previousSpecies =
    selectedIndex > 0 ? screen.allSpeciesList[selectedIndex - 1] : undefined
  const nextSpecies =
    selectedIndex >= 0 && selectedIndex < screen.allSpeciesList.length - 1
      ? screen.allSpeciesList[selectedIndex + 1]
      : undefined
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: previousSpecies !== undefined,
    canNavigateNext: nextSpecies !== undefined,
    onNavigate: (direction) => {
      const targetSpecies = screen.allSpeciesList[selectedIndex + direction]
      if (targetSpecies) screen.handleSelectSpecies(targetSpecies.id)
    }
  })

  return (
    <section
      className="digital-encyclopedia-screen game-screen-surface"
      aria-label={getTexts('GAME_ENCYCLOPEDIA_SCREEN_LABEL')}
    >
      <GameScreenBackButton
        ariaLabel={
          screen.selectedSpecies
            ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
            : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
        }
        onClick={screen.handleBack}
      />

      <div
        key={screen.selectedSpecies?.id ?? 'list'}
        className={
          screen.selectedSpecies
            ? 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-detail'
            : 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-list'
        }
      >
        {screen.selectedSpecies ? (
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
              <DigitalEncyclopediaDetail species={screen.selectedSpecies} />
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
            speciesList={screen.speciesList}
            searchTerm={screen.searchTerm}
            viewFormat={screen.viewFormat}
            onSearchChange={screen.handleSearchChange}
            onSelectSpecies={screen.handleSelectSpecies}
          />
        )}
      </div>
      {!screen.selectedSpecies && !showIntroduction && (
        <GameListControls
          format={screen.viewFormat}
          sortValue={screen.sortMethod}
          sortDirection={screen.sortDirection}
          sortOptions={sortOptions}
          sortMenuLabel={getTexts('GAME_ENCYCLOPEDIA_SORT_MENU_LABEL')}
          sortButtonLabel={getTexts('GAME_COLLECTION_SORT_BUTTON_LABEL', {
            '{{METHOD}}': sortLabel,
            '{{DIRECTION}}': sortDirectionLabel
          })}
          viewButtonLabel={getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
            '{{FORMAT}}': getTexts(
              screen.viewFormat === 'table'
                ? 'GAME_COLLECTION_VIEW_LIST'
                : 'GAME_COLLECTION_VIEW_TABLE'
            )
          })}
          onFormatChange={screen.setViewFormat}
          onSortChange={screen.handleSortChange}
        />
      )}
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
