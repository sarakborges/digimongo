import type { FC } from 'react'
import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import '../PlayerProfileTabs/PlayerProfileTabs.style.css'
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
          className="player-profile-tabs research-screen-tabs"
          role="tablist"
          aria-label={getTexts('GAME_RESEARCH_TABS_LABEL')}
        >
          <Button
            type="button"
            role="tab"
            className={
              activeTab === 'compose'
                ? 'player-profile-tab player-profile-tab-active'
                : 'player-profile-tab'
            }
            aria-selected={activeTab === 'compose'}
            onClick={() => setActiveTab('compose')}
          >
            {getTexts('GAME_RESEARCH_COMPOSE')}
          </Button>
          <span className="player-profile-tabs-separator" aria-hidden="true" />
          <Button
            type="button"
            role="tab"
            className={
              activeTab === 'patterns'
                ? 'player-profile-tab player-profile-tab-active'
                : 'player-profile-tab'
            }
            aria-selected={activeTab === 'patterns'}
            onClick={() => setActiveTab('patterns')}
          >
            {getTexts('GAME_RESEARCH_PATTERNS')}
          </Button>
        </nav>
      </header>
      <div
        className="research-screen-content game-screen-tab-panel"
        role="tabpanel"
        aria-label={getTexts(
          activeTab === 'compose'
            ? 'GAME_RESEARCH_COMPOSE'
            : 'GAME_RESEARCH_PATTERNS'
        )}
      >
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
