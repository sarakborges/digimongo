import type { FC } from 'react'

import type { DigimonDetailsScreenProps } from '../../../../Types'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { DigimonDetailsScreenDialogs } from '../DigimonDetailsScreenDialogs'
import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameTabsSwipePages } from '../GameTabs'

import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonDetailsScreenDialogs } from '../../../../Helpers/Systems/DigimonDetails'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import './DigimonDetailsScreen.style.css'

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
  digimon,
  species,
  previousDigimon,
  previousSpecies,
  nextDigimon,
  nextSpecies,
  digitalEnergy,
  speciesCodes,
  fieldCodes,
  attributeCodes,
  onBack,
  onDecompose,
  onNavigate,
  onTrain,
  onEvolve,
  onRename
}) => {
  const dialogs = useDigimonDetailsScreenDialogs({
    digimon,
    onRename,
    onDecompose
  })
  const displayName = getDigimonDisplayName(digimon, species)
  const pages = [
    ...(previousDigimon
      ? [{ digimon: previousDigimon, species: previousSpecies }]
      : []),
    { digimon, species },
    ...(nextDigimon ? [{ digimon: nextDigimon, species: nextSpecies }] : [])
  ]
  const pagesById = new Map(
    pages.map((page) => [page.digimon.id, page] as const)
  )
  const tabValues = pages.map(({ digimon: pageDigimon }) => pageDigimon.id)
  const swipe = useGameTabsSwipe({
    activeTab: digimon.id,
    tabValues,
    onNavigate: (targetId) =>
      onNavigate(targetId === previousDigimon?.id ? -1 : 1)
  })

  return (
    <GameScreenLayout
      className="digimon-details-screen game-screen-surface"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
          title={getTexts('UI_BACK_TO_COLLECTION')}
          onClick={onBack}
        />
      }
      controls={
        <>
          <DigimonDetailsScreenActions
            displayName={displayName}
            onDecompose={dialogs.openDecompose}
          />
          <DigimonDetailsScreenDialogs
            displayName={displayName}
            dialogs={dialogs}
          />
        </>
      }
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': displayName
      })}
    >
      <GameScreenContentPanel
        data-game-tabs-swipe
        onPointerDown={swipe.handlePointerDown}
        onPointerMove={swipe.handlePointerMove}
        onPointerUp={swipe.handlePointerUp}
        onPointerCancel={swipe.handlePointerCancel}
      >
        <GameTabsSwipePages
          activeTab={digimon.id}
          tabValues={tabValues}
          pageStyle={swipe.pageStyle}
          interactionClass={swipe.interactionClass}
          onTransitionEnd={swipe.handleTransitionEnd}
          renderTab={(digimonId) => {
            const page = pagesById.get(digimonId)
            if (!page) return null

            const isCurrent = digimonId === digimon.id

            return (
              <DigimonDetailsScreenPage
                digimon={page.digimon}
                species={page.species}
                idSuffix={digimonId}
                digitalEnergy={digitalEnergy}
                speciesCodes={speciesCodes}
                fieldCodes={fieldCodes}
                attributeCodes={attributeCodes}
                onTrain={onTrain}
                onEvolve={isCurrent ? onEvolve : undefined}
                onRequestRename={isCurrent ? dialogs.openNickname : undefined}
              />
            )
          }}
        />
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
