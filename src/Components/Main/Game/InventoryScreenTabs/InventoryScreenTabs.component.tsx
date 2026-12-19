import type { CSSProperties, TransitionEventHandler } from 'react'

import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'
import { InventoryCategory } from '../InventoryCategory'
import { InventoryScreenControls } from '../InventoryScreenControls'
import { InventoryScreenTabPage } from '../InventoryScreenTabPage'

import { getTexts } from '../../../../Helpers/Language'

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
  const tabs: GameTabOption<(typeof inventoryTabValues)[number]>[] = [
    { value: 'items', label: getTexts('GAME_INVENTORY_TAB_ITEMS') },
    { value: 'resources', label: getTexts('GAME_INVENTORY_TAB_RESOURCES') }
  ]

  return (
    <>
      <GameTabs
        activeTab={screen.activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_INVENTORY_TABS_LABEL')}
        onChange={screen.setActiveTab}
      />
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
      <InventoryScreenControls
        format={screen.displayFormat}
        sortMethod={screen.sortMethod}
        sortDirection={screen.sortDirection}
        onFormatChange={screen.setDisplayFormat}
        onSortChange={screen.handleSortChange}
      />
    </>
  )
}
