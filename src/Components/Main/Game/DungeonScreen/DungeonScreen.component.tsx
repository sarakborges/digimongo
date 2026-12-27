import type { FC } from 'react'

import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { WorldPointScreen } from '@/Components/Main/Game/WorldPointScreen'
import type { DungeonScreenProps } from '@/Components/Main/Game/DungeonScreen/DungeonScreen.type'

import { getTexts } from '@/Helpers/Language'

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
