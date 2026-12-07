import { type FC, useEffect, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PointOfInterest } from '../../../../Types'
import { FaArrowLeft } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DungeonScreen.style.css'

type DungeonScreenProps = {
  point: PointOfInterest
  onClose: () => void
}

export const DungeonScreen: FC<DungeonScreenProps> = ({ point, onClose }) => {
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    setImageFailed(false)
  }, [point.id, point.imageUrl])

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
      className="dungeon-screen"
      aria-label={getTexts('GAME_DUNGEON_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
    >
      {point.imageUrl && !imageFailed && (
        <img
          className="dungeon-screen-image"
          src={point.imageUrl}
          alt={point.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <header className="dungeon-screen-header">
        <p className="dungeon-screen-eyebrow">
          {getTexts('GAME_DUNGEON_CATEGORY_LABEL')}
        </p>
        <h1 className="dungeon-screen-title">{point.name}</h1>
      </header>

      {address && (
        <dl className="dungeon-screen-details">
          <div className="dungeon-screen-detail">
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
