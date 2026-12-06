import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PointOfInterest } from '../../../../Types'
import { FaArrowLeft } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PointOfInterestScreen.style.css'

type PointOfInterestScreenProps = {
  point: PointOfInterest
  onClose: () => void
}

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
  onClose
}) => {
  const address = [
    point.tags['addr:street'],
    point.tags['addr:housenumber'],
    point.tags['addr:suburb'] ?? point.tags['addr:district'],
    point.tags['addr:city']
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <section
      className="point-of-interest-screen"
      aria-label={getTexts('GAME_POI_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
    >
      {point.imageUrl && (
        <img
          className="point-of-interest-screen-image"
          src={point.imageUrl}
          alt={point.name}
          loading="lazy"
        />
      )}

      <header className="point-of-interest-screen-header">
        <p className="point-of-interest-screen-eyebrow">
          {getTexts('GAME_POI_CATEGORY_LABEL')}
        </p>
        <h1 className="point-of-interest-screen-title">{point.name}</h1>
      </header>

      <div
        className={`point-of-interest-screen-status point-of-interest-screen-status-${point.available ? 'available' : 'unavailable'}`}
        role="status"
      >
        <span className="point-of-interest-screen-status-indicator" />
        {getTexts(
          point.available
            ? 'GAME_POI_STATUS_AVAILABLE'
            : 'GAME_POI_STATUS_UNAVAILABLE'
        )}
      </div>

      {address && (
        <dl className="point-of-interest-screen-details">
          <div className="point-of-interest-screen-detail">
            <dt>{getTexts('GAME_POI_ADDRESS_LABEL')}</dt>
            <dd>{address}</dd>
          </div>
        </dl>
      )}

      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_POI_BACK_LABEL')}
        title={getTexts('GAME_POI_BACK_LABEL')}
        onClick={onClose}
      >
        <FaArrowLeft aria-hidden="true" />
      </Button>
    </section>
  )
}
