import type { CSSProperties, TransitionEventHandler } from 'react'

import { GameTabsSwipePages } from '../GameTabs'
import { InventoryScreenTabPage } from '../InventoryScreenTabPage'

import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

import './InventoryScreenTabs.style.css'

type InventoryScreenTabsProps = {
  screen: ReturnType<typeof useInventoryScreen>
  pageStyle: CSSProperties
  interactionClass: string
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}

const inventoryTabValues = ['items', 'resources'] as const

export function InventoryScreenTabs({
  screen,
  pageStyle,
  interactionClass,
  onTransitionEnd
}: InventoryScreenTabsProps) {
  return (
    <GameTabsSwipePages
        activeTab={screen.activeTab}
        tabValues={inventoryTabValues}
        pageStyle={pageStyle}
        interactionClass={interactionClass}
        onTransitionEnd={onTransitionEnd}
        className="inventory-screen-tabs-pages"
        renderTab={(tab) => (
          <div className="inventory-screen-tab-page">
            <InventoryScreenTabPage
              tab={tab}
              itemCategories={screen.itemCategories}
              resourceCategories={screen.resourceCategories}
              displayFormat={screen.displayFormat}
            />
          </div>
        )}
      />
  )
}
