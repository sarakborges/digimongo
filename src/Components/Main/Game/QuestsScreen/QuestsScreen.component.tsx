import type { FC } from 'react'

import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameWorkInProgress } from '../GameWorkInProgress'
import type { QuestsScreenProps } from './QuestsScreen.type'

import { getTexts } from '../../../../Helpers/Language'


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
