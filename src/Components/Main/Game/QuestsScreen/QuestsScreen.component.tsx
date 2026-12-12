import type { FC } from 'react'

import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'

import { getTexts } from '../../../../Helpers/Language'

import './QuestsScreen.style.css'

type QuestsScreenProps = {
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onClose: () => void
}

export const QuestsScreen: FC<QuestsScreenProps> = ({
  showIntroduction,
  onDismissIntroduction,
  onClose
}) => (
  <section
    className="quests-screen game-screen-surface"
    aria-label={getTexts('GAME_QUESTS_TITLE')}
  >
    <div className="quests-screen-content">
      <p>{getTexts('GAME_WORK_IN_PROGRESS')}</p>
    </div>
    <GameScreenBackButton
      ariaLabel={getTexts('GAME_CLOSE_MENU')}
      onClick={onClose}
    />
    {showIntroduction && (
      <FirstVisitIntroductionModal
        title={getTexts('GAME_QUESTS_INTRODUCTION_TITLE')}
        description={getTexts('GAME_QUESTS_INTRODUCTION_DESCRIPTION')}
        onContinue={onDismissIntroduction}
      />
    )}
  </section>
)
