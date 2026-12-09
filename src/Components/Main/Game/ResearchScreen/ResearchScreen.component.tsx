import type { FC } from 'react'
import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { ResearchScreenMetrics } from '../ResearchScreenMetrics/ResearchScreenMetrics.component'
import { ResearchScreenTabs } from '../ResearchScreenTabs/ResearchScreenTabs.component'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import '../PlayerProfileTabs/PlayerProfileTabs.style.css'
import './ResearchScreen.style.css'

type ResearchTab = 'compose' | 'patterns'

type ResearchScreenProps = {
  discoveredPatternsCount: number
  digimonsComposed: number
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onBack: () => void
}

export const ResearchScreen: FC<ResearchScreenProps> = ({
  discoveredPatternsCount,
  digimonsComposed,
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
        <ResearchScreenTabs activeTab={activeTab} onChange={setActiveTab} />
      </header>
      <ResearchScreenMetrics
        discoveredPatternsCount={discoveredPatternsCount}
        digimonsComposed={digimonsComposed}
      />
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
