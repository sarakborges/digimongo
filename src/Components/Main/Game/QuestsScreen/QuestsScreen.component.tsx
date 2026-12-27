import type { FC } from 'react'

import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { GameWorkInProgress } from '@/Components/Main/Game/GameWorkInProgress'
import type { QuestsScreenProps } from '@/Components/Main/Game/QuestsScreen/QuestsScreen.type'

import { getTexts } from '@/Helpers/Language'

export const QuestsScreen: FC<QuestsScreenProps> = ({
  showIntroduction,
  onDismissIntroduction,
  onClose
}) => (
  <GameScreenLayout
    layer="modal"
    spacing="relaxed"
    topPadding="header"
    touchAction="manipulation"
    enterAnimation="fade"
    aria-label={getTexts('GAME_QUESTS_TITLE')}
    closeButton={
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      />
    }
  >
    <GameScreenContentPanel variant="centered">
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
