import { type FC, useEffect, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PointOfInterest } from '../../../../Types'
import { PointOfInterestImageAttribution } from '../PointOfInterestImageAttribution'
import { FaXmark } from 'react-icons/fa6'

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

  return (
    <section
      className="dungeon-screen game-screen-surface"
      aria-label={getTexts('GAME_DUNGEON_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
    >
      {point.imageUrl && !imageFailed && (
        <div className="dungeon-screen-media">
          <img
            className="dungeon-screen-image"
            src={point.imageUrl}
            alt={point.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
          <PointOfInterestImageAttribution
            attribution={point.imageAttribution}
            variant="dungeon"
          />
        </div>
      )}

      <header className="dungeon-screen-header">
        <p className="dungeon-screen-eyebrow">
          {getTexts('GAME_DUNGEON_CATEGORY_LABEL')}
        </p>
        <h1 c¶»§q«^