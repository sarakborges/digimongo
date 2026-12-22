import type { FC } from 'react'

import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { PointOfInterestRewardControls } from './PointOfInterestRewardControls'
import { WorldPointScreen } from '../WorldPointScreen'

import { GameScreenLayout } from '../GameScreenLayout'
import { getTexts } from '../../../../Helpers/Language'
import { usePointOfInterestScreen } from '../../../../Helpers/Systems/PointOfInterest'

type PointOfInterestScreenProps = {
  point: PointOfInterest
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onClose: () => void
}

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
  showIntroduction,
  onDismissIntroduction,
  onCollectReward,
  onClose
}) => {
  const screen = usePointOfInterestScreen({ point, onCollectReward })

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
    >
      <PointOfInterestRewardControls {...screen} />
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
