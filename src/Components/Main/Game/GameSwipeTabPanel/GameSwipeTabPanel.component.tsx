import type { SwipeDirection } from '@/Types'

import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import { GameTabs } from '@/Components/Main/Game/GameTabs'
import type { GameSwipeTabPanelProps } from '@/Components/Main/Game/GameSwipeTabPanel/GameSwipeTabPanel.type'

export function GameSwipeTabPanel<Value extends string>({
  activeTab,
  tabs,
  ariaLabel,
  onChange,
  onTabSelect,
  onBoundarySwipe,
  renderPage,
  size,
  enterAnimation,
  role
}: GameSwipeTabPanelProps<Value>) {
  const tabValues = tabs.map(({ value }) => value)
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues,
    onNavigate: onChange,
    onBoundarySwipe
  })

  const handleTabSelect = (tab: Value) => {
    onTabSelect?.(tab)
    swipe.navigateTo(tab)
  }

  return (
    <GameScreenContentPanel
      enterAnimation={enterAnimation}
      touchAction="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      role={role}
      variant="subtabs"
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={ariaLabel}
        size={size}
        onChange={handleTabSelect}
      />
      <GameSwipePages
        items={tabValues}
        activeIndex={tabValues.indexOf(activeTab)}
        getKey={(tab) => tab}
        pageStyle={swipe.pageStyle}
        interactionState={swipe.interactionState}
        targetIndex={swipe.targetIndex}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => renderPage(tab, swipe.handleBoundarySwipe)}
      />
    </GameScreenContentPanel>
  )
}
