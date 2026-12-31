import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { SwipePages } from '@/Components/molecules/SwipePages'
import type { SwipeTabPanelProps } from '@/Components/organisms/SwipeTabPanel/SwipeTabPanel.type'
import { TabBar } from '@/Components/molecules/TabBar'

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
        items={tabValues}
        activeIndex={tabValues.indexOf(activeTab)}
        targetIndex={
          swipe.navigationTarget === null
            ? undefined
            : tabValues.indexOf(swipe.navigationTarget)
        }
        pageStyle={swipe.pageStyle}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => renderPage(tab, swipe.handleBoundarySwipe)}
      />
    </ContentPanel>
  )
}
