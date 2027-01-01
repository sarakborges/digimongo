import { useState } from 'react'

import type { ResearchTab } from './ResearchScreen.Type'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { WorkInProgress } from '@/Components/Atoms/WorkInProgress/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { TabBar } from '@/Components/Molecules/TabBar/Index'
import type { TabOption } from '@/Components/Molecules/TabBar/Index'
import { FirstVisitIntroductionModal } from '@/Components/Organisms/FirstVisitIntroductionModal/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export function ResearchScreen() {
  const handleOpenMenu = useGameNavigationStore((state) => state.handleOpenMenu)
  const { profile, markPageSeen } = usePlayerProfile()
  const showIntroduction = !profile?.seenPages.includes('research')
  const [activeTab, setActiveTab] = useState<ResearchTab>('compose')
  const tabs: TabOption<ResearchTab>[] = [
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
    <ScreenLayout
      data-layer="background"
      data-enter-animation="fade"
      tabs={
        <TabBar
          activeTab={activeTab}
          tabs={tabs}
          ariaLabel={getTexts('GAME_RESEARCH_TABS_LABEL')}
          onChange={swipe.navigateTo}
        />
      }
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_CLOSE_MENU')}
          onClick={handleOpenMenu}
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
      <SwipePages
        items={tabValues}
        activeIndex={tabValues.indexOf(activeTab)}
        pageStyle={swipe.pageStyle}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => (
          <ContentPanel
            role="tabpanel"
            aria-label={getTexts(
              tab === 'compose'
                ? 'GAME_RESEARCH_COMPOSE'
                : 'GAME_RESEARCH_PATTERNS'
            )}
          >
            <WorkInProgress />
          </ContentPanel>
        )}
      />
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_RESEARCH_INTRODUCTION_TITLE')}
          description={getTexts('GAME_RESEARCH_INTRODUCTION_DESCRIPTION')}
          onContinue={() => {
            void markPageSeen('research')
          }}
        />
      )}
    </ScreenLayout>
  )
}
