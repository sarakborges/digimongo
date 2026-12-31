import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import type { DungeonScreenProps } from '@/Components/pages/DungeonScreen/DungeonScreen.type'
import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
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
