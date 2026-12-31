import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/Main/Game/ScreenCloseButton'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { GameWorkInProgress } from '@/Components/Main/Game/GameWorkInProgress'
import type { QuestsScreenProps } from '@/Components/Main/Game/QuestsScreen/QuestsScreen.type'

export const QuestsScreen: FC<QuestsScreenProps> = ({
  showIntroduction,
  onDismissIntroduction,
  onClose
}) => (
  <GameScreenLayout
    data-layer="modal"
    data-touch-action="manipulation"
    data-enter-animation="fade"
    aria-label={getTexts('GAME_QUESTS_TITLE')}
    closeButton={
      <ScreenCloseButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      />
    }
  >
    <GameScreenContentPanel>
      <GameWorkInProgress />
    </GameScreenContentPanel>
    {showIntroduction && (
      <FirstVisitIntroductionModal
        title={getTexts('GAME_QUESTS_INTRODUCTION_TITLE')}
        description={getTexts('GAME_QUESTS_INTRODUCTION_DESCRIPTION')}
        onContinue={onDismissIntroduction}
      />
    )}
  </GameScreenLayout>
)
