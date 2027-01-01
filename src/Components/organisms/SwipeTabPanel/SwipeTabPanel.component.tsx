import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'

import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { SwipePages } from '@/Components/molecules/SwipePages/Index'
import type { SwipeTabPanelProps } from '@/Components/organisms/SwipeTabPanel/SwipeTabPanel.type'
import { TabBar } from '@/Components/molecules/TabBar/Index'

export function SwipeTabPanel<Value extends string>({
  activeTab,
  tabs,
  onChange,
  onBoundarySwipe,
  renderPage
}: SwipeTabPanelProps<Value>) {
  const tabValues = tabs.map(({ value }) => value)
  const compact = tabs.length > 2
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues,
    onNavigate: onChange,
    onBoundarySwipe
  })
  const activeIndex = tabValues.indexOf(activeTab)
  const navigationTarget = swipe.navigationTarget
  const targetIndex =
    navigationTarget === null ? -1 : tabValues.indexOf(navigationTarget)
  const isNavigating =
    navigationTarget !== null &&
    targetIndex >= 0 &&
    targetIndex !== activeIndex
  const pageItems = isNavigating
    ? targetIndex > activeIndex
      ? [activeTab, navigationTarget]
      : [navigationTarget, activeTab]
    : tabValues
  const pageActiveIndex = isNavigating
    ? targetIndex > activeIndex
      ? 0
      : 1
    : activeIndex

  return (
    <ContentPanel
      enterAnimation={compact ? 'slide-in-from-left' : undefined}
      touchAction="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      role="tabpanel"
      variant="subtabs"
    >
      <TabBar
        activeTab={activeTab}
        tabs={tabs}
        size={compact ? 'small' : 'default'}
        onChange={swipe.navigateTo}
      />
      <SwipePages
        items={pageItems}
        activeIndex={pageActiveIndex}
        pageStyle={swipe.pageStyle}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => renderPage(tab, swipe.handleBoundarySwipe)}
      />
    </ContentPanel>
  )
}
