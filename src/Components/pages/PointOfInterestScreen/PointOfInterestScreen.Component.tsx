import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { usePointOfInterestScreen } from '@/Helpers/Systems/PointOfInterest/Index'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal/Index'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton/Index'
import { PointOfInterestRewardControls } from '@/Components/molecules/PointOfInterestRewardControls/Index'
import { WorldPointDetails } from '@/Components/organisms/WorldPointDetails/Index'

export const PointOfInterestScreen: FC = () => {
  const { profile, markPoiIntroductionSeen } = usePlayerProfile()
  const pointSelection = useWorldInteractionStore(
    (state) => state.selectedPointOfInterest
  )
  const setSelectedPointOfInterest = useWorldInteractionStore(
    (state) => state.setSelectedPointOfInterest
  )
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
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
            onClick={() => {
              setSelectedPointOfInterest(null)
              triggerTransition()
            }}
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
      {!profile?.seenPages.includes('poi') && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_POI_INTRODUCTION_TITLE')}
          description={getTexts('GAME_POI_INTRODUCTION_DESCRIPTION')}
          onContinue={markPoiIntroductionSeen}
        />
      )}
    </WorldPointDetails>
  )
}
