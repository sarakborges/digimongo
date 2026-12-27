import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import { InventoryScreenTabPage } from '@/Components/Main/Game/InventoryScreenTabPage'
import type { InventoryScreenTabsProps } from '@/Components/Main/Game/InventoryScreenTabs/InventoryScreenTabs.type'

const inventoryTabValues = ['items', 'resources'] as const

export function InventoryScreenTabs({
  screen,
  pageStyle,
  interactionState,
  targetIndex,
  onTransitionEnd
}: InventoryScreenTabsProps) {
  return (
    <GameSwipePages
      items={inventoryTabValues}
      activeIndex={inventoryTabValues.indexOf(screen.activeTab)}
      getKey={(item) => item}
      pageStyle={pageStyle}
      interactionState={interactionState}
      targetIndex={targetIndex}
      onTransitionEnd={onTransitionEnd}
      renderPage={(tab) => (
        <InventoryScreenTabPage
          tab={tab}
          itemCategories={screen.itemCategories}
          resourceCategories={screen.resourceCategories}
          displayFormat={screen.displayFormat}
        />
      )}
    />
  )
}
