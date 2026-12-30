import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'
import { usePointOfInterestScreen } from '@/Helpers/Systems/PointOfInterest'

import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { PointOfInterestRewardControls } from '@/Components/Main/Game/PointOfInterestRewardControls'
import { WorldPointScreen } from '@/Components/Main/Game/WorldPointScreen'
import type { PointOfInterestScreenProps } from '@/Components/Main/Game/PointOfInterestScreen/PointOfInterestScreen.type'

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
  isSaving,
  onCollectReward,
  onClose
}) => {
  const { profile, markPoiIntroductionSeen } = usePlayerProfile()
  const screen = usePointOfInterestScreen({ point, isSaving, onCollectReward })

  return (
    <WorldPointScreen
      variant="access-point"
      ariaLabel={getTexts('GAME_POI_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
      name={point.name}
      imageUrl={point.imageUrl}
      available={screen.isAvailable}
      closeButton={
        !screen.saveError ? (
          <GameScreenBackButton
            ariaLabel={getTexts('GAME_POI_BACK_LABEL')}
            onClick={onClose}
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
    </WorldPointScreen>
  )
}
