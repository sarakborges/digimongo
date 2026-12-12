import type { FC } from 'react'

import { FaRotate, FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'
import { usePointOfInterestScreen } from '../../../../Helpers/Systems/PointOfInterest'
import type { PointOfInterest } from '../../../../Types'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'

import './PointOfInterestScreen.style.css'

type PointOfInterestScreenProps = {
  point: PointOfInterest
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onCollectReward: () => Promise<number | null>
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
      <div className="point-of-interest-screen-reward">
        {screen.isSaving && (
          <div className="point-of-interest-screen-save-state" role="status">
            <span className="point-of-interest-screen-spinner" aria-hidden="true" />
            <span>{getTexts('GAME_POI_SAVING')}</span>
          </div>
        )}
        {screen.saveError && !screen.isSaving && (
          <div className="point-of-interest-screen-save-error" role="alert">
            <p>{screen.saveError || getTexts('GAME_POI_SAVE_ERROR')}</p>
            <Button
              type="button"
              className="point-of-interest-screen-retry-button"
              aria-label={getTexts('GAME_POI_RETRY')}
              title={getTexts('GAME_POI_RETRY')}
              onClick={screen.handleRetry}
            >
              <FaRotate aria-hidden="true" />
            </Button>
          </div>
        )}
        {!screen.isSaving && !screen.saveError && (
          <Button
            type="button"
            className="point-of-interest-screen-collect-button"
            disabled={!screen.isAvailable}
            onClick={screen.handleCollectReward}
          >
            {screen.isAvailable
              ? getTexts('GAME_POI_COLLECT_REWARD')
              : screen.cooldownRemainingMs > 0
                ? getTexts('GAME_POI_COOLDOWN_REMAINING', {
                    '{{TIME}}': screen.remainingTime
                  })
                : getTexts('GAME_POI_STATUS_UNAVAILABLE')}
          </Button>
        )}
      </div>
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
