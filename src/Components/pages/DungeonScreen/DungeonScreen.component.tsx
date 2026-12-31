import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import type { DungeonScreenProps } from '@/Components/pages/DungeonScreen/DungeonScreen.type'
import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/Main/Game/ScreenCloseButton'
import { WorldPointDetails } from '@/Components/organisms/WorldPointDetails'

export const DungeonScreen: FC<DungeonScreenProps> = ({
  point,
  showIntroduction,
  onDismissIntroduction,
  onClose
}) => (
  <WorldPointDetails
    variant="dungeon"
    point={point}
    closeButton={
      <ScreenCloseButton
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
  </WorldPointDetails>
)
