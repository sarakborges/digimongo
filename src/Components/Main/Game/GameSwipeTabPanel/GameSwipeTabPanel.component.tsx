import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import type { GameSwipeTabPanelProps } from '@/Components/Main/Game/GameSwipeTabPanel/GameSwipeTabPanel.type'
import { GameTabs } from '@/Components/Main/Game/GameTabs'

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
        onChange={(tab) => {
          swipe.navigateTo(tab)
          onTabSelect?.(tab)
        }}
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
