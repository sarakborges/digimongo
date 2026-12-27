import type { FC } from 'react'

import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { PointOfInterestRewardControls } from '@/Components/Main/Game/PointOfInterestScreen/PointOfInterestRewardControls'
import { WorldPointScreen } from '@/Components/Main/Game/WorldPointScreen'
import type { PointOfInterestScreenProps } from '@/Components/Main/Game/PointOfInterestScreen/PointOfInterestScreen.type'

import { getTexts } from '@/Helpers/Language'
import { usePointOfInterestScreen } from '@/Helpers/Systems/PointOfInterest'

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
  isSaving,
  showIntroduction,
  onDismissIntroduction,
  onCollectReward,
  onClose
}) => {
  const screen = usePointOfInterestScreen({ point, isSaving, onCollectReward })

  return (
    <WorldPointScreen
      variant="access-point"
      ariaLabel={getTexts('GAME_POI_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
      categoryLabel={getTexts('GAME_POI_CATEGORY_LABEL')}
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
      controls={<PointOfInterestRewardControls {...screen} />}
    >
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_POI_INTRODUCTION_TITLE')}
          description={getTexts('GAME_POI_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </WorldPointScreen>
  )
}
