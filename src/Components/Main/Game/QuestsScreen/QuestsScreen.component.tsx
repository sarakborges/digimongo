import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { FaXmark } from 'react-icons/fa6'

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
    <Button
      type="button"
      className="game-control-button game-back-button"
      aria-label={getTexts('GAME_CLOSE_MENU')}
      title={getTexts('GAME_CLOSE_MENU')}
      onClick={onClose}
    >
      <FaXmark aria-hidden="true" />
    </Button>
    {showIntroduction && (
      <FirstVisitIntroductionModal
        title={getTexts('GAME_QUESTS_INTRODUCTION_TITLE')}
        description={getTexts('GAME_QUESTS_INTRODUCTION_DESCRIPTION')}
        onContinue={onDismissIntroduction}
      />
    )}
  </section>
)
