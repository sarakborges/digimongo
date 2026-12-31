import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'
import { useGameNavigation } from '@/Helpers/Systems/Navigation'
import { usePointOfInterestScreen } from '@/Helpers/Systems/PointOfInterest'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { PointOfInterestRewardControls } from '@/Components/molecules/PointOfInterestRewardControls'
import { WorldPointDetails } from '@/Components/organisms/WorldPointDetails'
import type { PointOfInterestScreenProps } from '@/Components/pages/PointOfInterestScreen/PointOfInterestScreen.type'

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  onCollectReward
}) => {
  const { profile, markPoiIntroductionSeen } = usePlayerProfile()
  const pointSelection = useWorldInteractionStore(
    (state) => state.selectedPointOfInterest
  )
  const setSelectedPointOfInterest = useWorldInteractionStore(
    (state) => state.setSelectedPointOfInterest
  )
  const navigation = useGameNavigation()
  const point = pointSelection
    ? {
        ...pointSelection,
        cooldownUntil: profile?.pointOfInterestCooldowns?.[pointSelection.id]
      }
    : null
  const screen = usePointOfInterestScreen({ point, onCollectReward })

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
              navigation.triggerTransition()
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
