import type { FC } from 'react'

import type { QuestsScreenProps } from './QuestsScreen.type'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameWorkInProgress } from '../GameWorkInProgress'

import { getTexts } from '../../../../Helpers/Language'

import './QuestsScreen.style.css'

export const QuestsScreen: FC<QuestsScreenProps> = ({
  showIntroduction,
  onDismissIntroduction,
  onClose
}) => (
  <GameScreenLayout
    data-screen="quests"
    aria-label={getTexts('GAME_QUESTS_TITLE')}
    closeButton={
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      />
    }
  >
    <GameScreenContentPanel variant="quests">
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
