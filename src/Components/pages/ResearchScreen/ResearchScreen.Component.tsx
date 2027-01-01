import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal/Index'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton/Index'
import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { ScreenLayout } from '@/Components/templates/ScreenLayout/Index'
import { SwipePages } from '@/Components/molecules/SwipePages/Index'
import { TabBar } from '@/Components/molecules/TabBar/Index'
import type { TabOption } from '@/Components/molecules/TabBar/Index'
import { WorkInProgress } from '@/Components/atoms/WorkInProgress/Index'
import type { ResearchTab } from '@/Components/pages/ResearchScreen/ResearchScreen.Type'

export function ResearchScreen() {
  const handleOpenMenu = useGameNavigationStore(
    (state) => state.handleOpenMenu
  )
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
