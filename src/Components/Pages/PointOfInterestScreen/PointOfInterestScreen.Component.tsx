import type { FC } from 'react'

import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { usePointOfInterestScreen } from '@/Helpers/Systems/PointOfInterest/Index'
import {
  useFirstVisitIntroduction,
  usePlayerProfile
} from '@/Helpers/Systems/Profile/Index'
import { useWorldInteractionExit } from '@/Helpers/Systems/World/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { PointOfInterestRewardControls } from '@/Components/Molecules/PointOfInterestRewardControls/Index'
import { FirstVisitIntroductionModal } from '@/Components/Organisms/FirstVisitIntroductionModal/Index'
import { WorldPointDetails } from '@/Components/Organisms/WorldPointDetails/Index'

export const PointOfInterestScreen: FC = () => {
  const { profile } = usePlayerProfile()
  const { showIntroduction, handleContinue } = useFirstVisitIntroduction('poi')
  const pointSelection = useWorldInteractionStore(
    (state) => state.selectedPointOfInterest
  )
  const setSelectedPointOfInterest = useWorldInteractionStore(
    (state) => state.setSelectedPointOfInterest
  )
  const handleExit = useWorldInteractionExit(setSelectedPointOfInterest)
  const point = pointSelection
    ? {
        ...pointSelection,
        cooldownUntil: profile?.pointOfInterestCooldowns?.[pointSelection.id]
      }
    : null
  const screen = usePointOfInterestScreen({ point })

  if (!point) return null

  return (
    <WorldPointDetails
      variant="access-point"
      point={{ ...point, available: screen.isAvailable }}
      closeButton={
        !screen.saveError ? (
          <ScreenCloseButton
            ariaLabel={getTexts('GAME_POI_BACK_LABEL')}
            onClick={handleExit}
          />
        ) : null
      }
      controls={
        <PointOfInterestRewardControls
          isSaving={screen.isSaving}
          saveError={screen.saveError}
          isAvailable={screen.isAvailable}
          cooldownRemainingMs={screen.cooldownRemainingMs}
          handleCollectReward={screen.handleCollectReward}
        />
      }
    >
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_POI_INTRODUCTION_TITLE')}
          description={getTexts('GAME_POI_INTRODUCTION_DESCRIPTION')}
          onContinue={handleContinue}
        />
      )}
    </WorldPointDetails>
  )
}
