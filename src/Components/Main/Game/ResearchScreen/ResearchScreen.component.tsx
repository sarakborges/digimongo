import type { FC } from 'react'
import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './ResearchScreen.style.css'

type ResearchTab = 'compose' | 'patterns'

type ResearchScreenProps = {
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onBack: () => void
}

export const ResearchScreen: FC<ResearchScreenProps> = ({
  showIntroduction,
  onDismissIntroduction,
  onBack
}) => {
  const [activeTab, setActiveTab] = useState<ResearchTab>('compose')

  return (
    <section
      className="research-screen game-screen-surface"
      aria-label={getTexts('GAME_RESEARCH_TITLE')}
    >
      <header>
        <h1>{getTexts('GAME_RESEARCH_TITLE')}</h1>
        <nav
          className="research-screen-tabs"
          aria-label={getTexts('GAME_RESEARCH_TABS_LABEL')}
        >
          <Button
            type="button"
            aria-pressed={activeTab === 'compose'}
            onClick={() => setActiveTab('compose')}
          >
            {getTexts('GAME_RESEARCH_COMPOSE')}
          </Button>
          <Button
            type="button"
            aria-pressed={activeTab === 'patterns'}
            onClick={() => setActiveTab('patterns')}
          >
            {getTexts('GAME_RESEARCH_PATTERNS')}
          </Button>
        </nav>
      </header>
      <div className="research-screen-content" role="tabpanel">
        <p>{getTexts('GAME_WORK_IN_PROGRESS')}</p>
      </div>
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_CLOSE_MENU')}
        title={getTexts('GAME_CLOSE_MENU')}
        onClick={onBack}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_RESEARCH_INTRODUCTION_TITLE')}
          description={getTexts('GAME_RESEARCH_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </section>
  )
}
