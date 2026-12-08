import { type FC, useEffect, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PointOfInterest } from '../../../../Types'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DungeonScreen.style.css'

type DungeonScreenProps = {
  point: PointOfInterest
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onClose: () => void
}

export const DungeonScreen: FC<DungeonScreenProps> = ({
  point,
  showIntroduction,
  onDismissIntroduction,
  onClose
}) => {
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
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_POI_BACK_LABEL')}
        title={getTexts('GAME_POI_BACK_LABEL')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_DUNGEON_INTRODUCTION_TITLE')}
          description={getTexts('GAME_DUNGEON_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </section>
  )
}
