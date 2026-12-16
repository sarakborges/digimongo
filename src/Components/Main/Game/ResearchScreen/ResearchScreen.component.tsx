import { type FC, useState } from 'react'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { GameWorkInProgress } from '../GameWorkInProgress'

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
  const tabs: GameTabOption<ResearchTab>[] = [
    { value: 'compose', label: getTexts('GAME_RESEARCH_COMPOSE') },
    { value: 'patterns', label: getTexts('GAME_RESEARCH_PATTERNS') }
  ]
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues: tabs.map((tab) => tab.value),
    onChange: setActiveTab
  })

  return (
    <section
      className="research-screen game-screen-surface"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_RESEARCH_TITLE')}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_RESEARCH_TABS_LABEL')}
        onChange={setActiveTab}
      />
      <div
        key={activeTab}
        className="research-screen-content game-screen-tab-panel"
        role="tabpanel"
        aria-label={getTexts(
          activeTab === 'compose'
            ? 'GAME_RESEARCH_COMPOSE'
            : 'GAME_RESEARCH_PATTERNS'
        )}
      >
        <GameWorkInProgress />
      </div>
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onBack}
      />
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
