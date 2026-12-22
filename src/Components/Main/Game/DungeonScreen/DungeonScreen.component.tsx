import type { FC } from 'react'

import type { PointOfInterest } from '../../../../Types'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { WorldPointScreen } from '../WorldPointScreen'

import { GameScreenLayout } from '../GameScreenLayout'
import { getTexts } from '../../../../Helpers/Language'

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
}) => (
  <WorldPointScreen
    variant="dungeon"
    ariaLabel={getTexts('GAME_DUNGEON_SCREEN_LABEL', {
      '{{NAME}}': point.name
    })}
    categoryLabel={getTexts('GAME_DUNGEON_CATEGORY_LABEL')}
    name={point.name}
    imageUrl={point.imageUrl}
    closeButton={
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_POI_BACK_LABEL')}
        onClick={onClose}
      />
    }
  >
    {showIntroduction && (
      <FirstVisitIntroductionModal
        title={getTexts('GAME_DUNGEON_INTRODUCTION_TITLE')}
        description={getTexts('GAME_DUNGEON_INTRODUCTION_DESCRIPTION')}
        onContinue={onDismissIntroduction}
      />
    )}
  </WorldPointScreen>
)
