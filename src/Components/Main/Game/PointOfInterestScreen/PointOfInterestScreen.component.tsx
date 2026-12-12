import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { PointOfInterestRewardControls } from './PointOfInterestRewardControls'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { usePointOfInterestScreen } from '../../../../Helpers/Systems/PointOfInterest'

import './PointOfInterestScreen.style.css'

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
    <section
      className="point-of-interest-screen game-screen-surface"
      aria-label={getTexts('GAME_POI_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
    >
      <div className="point-of-interest-screen-hero">
        <p className="point-of-interest-screen-eyebrow">
          {getTexts('GAME_POI_CATEGORY_LABEL')}
        </p>
        {point.imageUrl && !screen.imageFailed && (
          <img
            className="point-of-interest-screen-image"
            src={point.imageUrl}
            alt={point.name}
            loading="lazy"
            onError={screen.handleImageError}
          />
        )}
      </div>
      <header className="point-of-interest-screen-header">
        <h1 className="point-of-interest-screen-title">{point.name}</h1>
      </header>
      <PointOfInterestRewardControls {...screen} />
      {!screen.isSaving && !screen.saveError && (
        <Button
          type="button"
          className="game-control-button game-back-button"
          aria-label={getTexts('GAME_POI_BACK_LABEL')}
          title={getTexts('GAME_POI_BACK_LABEL')}
          onClick={onClose}
        >
          <FaXmark aria-hidden="true" />
        </Button>
      )}
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_POI_INTRODUCTION_TITLE')}
          description={getTexts('GAME_POI_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </section>
  )
}
