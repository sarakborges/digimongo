import type { CSSProperties, TransitionEventHandler } from 'react'

import { GameTabsSwipePages } from '../GameTabs'
import { InventoryScreenTabPage } from '../InventoryScreenTabPage'

import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

type InventoryScreenTabsProps = {
  screen: ReturnType<typeof useInventoryScreen>
  pageStyle: CSSProperties
  interactionState?: 'dragging' | 'settling'
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}

const inventoryTabValues = ['items', 'resources'] as const

export function InventoryScreenTabs({
  screen,
  pageStyle,
  interactionState,
  onTransitionEnd
}: InventoryScreenTabsProps) {
  return (
    <GameTabsSwipePages
      activeTab={screen.activeTab}
      tabValues={inventoryTabValues}
      pageStyle={pageStyle}
      interactionState={interactionState}
      onTransitionEnd={onTransitionEnd}
      renderTab={(tab) => (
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
