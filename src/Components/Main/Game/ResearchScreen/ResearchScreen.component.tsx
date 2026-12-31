import { type FC, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { FirstVisitIntroductionModal } from '@/Components/Main/Game/FirstVisitIntroductionModal'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import { GameTabs } from '@/Components/Main/Game/GameTabs'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { GameWorkInProgress } from '@/Components/Main/Game/GameWorkInProgress'
import type {
  ResearchScreenProps,
  ResearchTab
} from '@/Components/Main/Game/ResearchScreen/ResearchScreen.type'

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
  const tabValues = tabs.map((tab) => tab.value)
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues,
    onNavigate: setActiveTab
  })

  return (
    <GameScreenLayout
      data-layer="background"
      data-enter-animation="fade"
      tabs={
        <GameTabs
          activeTab={activeTab}
          tabs={tabs}
          ariaLabel={getTexts('GAME_RESEARCH_TABS_LABEL')}
          onChange={swipe.navigateTo}
        />
      }
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_CLOSE_MENU')}
          onClick={onBack}
        />
      }
      data-touch-action="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_RESEARCH_TITLE')}
    >
      <GameSwipePages
        items={tabValues}
        activeIndex={tabValues.indexOf(activeTab)}
        getKey={(item) => item}
        pageStyle={swipe.pageStyle}
        interactionState={swipe.interactionState}
        targetIndex={swipe.targetIndex}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => (
          <GameScreenContentPanel
            role="tabpanel"
            aria-label={getTexts(
              tab === 'compose'
                ? 'GAME_RESEARCH_COMPOSE'
                : 'GAME_RESEARCH_PATTERNS'
            )}
          >
            <GameWorkInProgress />
          </GameScreenContentPanel>
        )}
      />
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_RESEARCH_INTRODUCTION_TITLE')}
          description={getTexts('GAME_RESEARCH_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </GameScreenLayout>
  )
}
