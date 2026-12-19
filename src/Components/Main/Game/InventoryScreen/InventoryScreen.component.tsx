import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { InventoryCategory } from '../InventoryCategory'
import { InventoryScreenControls } from '../InventoryScreenControls'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'
import { usePlayerInventory } from '../../../../Helpers/Systems/Inventory'
import {
  type InventoryScreenTab,
  useInventoryScreen
} from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'
import { usePlayerProfile } from '../../../../Helpers/Systems/Profile'

import './InventoryScreen.style.css'

const inventoryTabValues: readonly InventoryScreenTab[] = [
  'items',
  'resources'
]

type InventoryScreenProps = {
  onBack: () => void
}

export function InventoryScreen({ onBack }: InventoryScreenProps) {
  const inventory = usePlayerInventory()
  const { profile } = usePlayerProfile()
  const screen = useInventoryScreen(
    inventory.items,
    profile?.digitalEnergy ?? 0,
    profile?.codeFragments ?? 0,
    profile?.speciesCodes ?? {}
  )
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: inventoryTabValues,
    onNavigate: screen.setActiveTab
  })
  const tabs: GameTabOption<InventoryScreenTab>[] = [
    {
      value: 'items',
      label: getTexts('GAME_INVENTORY_TAB_ITEMS')
    },
    {
      value: 'resources',
      label: getTexts('GAME_INVENTORY_TAB_RESOURCES')
    }
  ]

  return (
    <section
      className="inventory-screen game-screen-surface"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
    >
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_INVENTORY_BACK_LABEL')}
        onClick={onBack}
      />

      {inventory.status === 'loading' && (
        <p className="inventory-screen-status" role="status">
          {getTexts('GAME_INVENTORY_LOADING')}
        </p>
      )}

      {inventory.status === 'error' && (
        <div className="inventory-screen-status" role="alert">
          <h2 className="game-ui-heading">
            {getTexts('GAME_INVENTORY_ERROR_TITLE')}
          </h2>
          <p>{getTexts('GAME_INVENTORY_ERROR_DESCRIPTION')}</p>
        </div>
      )}

      {inventory.status === 'ready' && (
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
            pageStyle={swipe.pageStyle}
            interactionClass={swipe.interactionClass}
            onTransitionEnd={swipe.handleTransitionEnd}
            className="inventory-screen-tabs-pages"
            renderTab={(tab) => (
              <div className="inventory-screen-tab-page">
                <div className="inventory-screen-content game-screen-tab-panel">
                  {tab === 'items' ? (
                    screen.itemCategories.length > 0 ? (
                      screen.itemCategories.map(({ category, items }) => (
                        <InventoryCategory
                          key={category.id}
                          category={category}
                          items={items}
                          displayFormat={screen.displayFormat}
                        />
                      ))
                    ) : (
                      <DigimonCollectionEmptyState
                        title={getTexts('GAME_INVENTORY_NO_ITEMS_TITLE')}
                        description={getTexts(
                          'GAME_INVENTORY_NO_ITEMS_DESCRIPTION'
                        )}
                      />
                    )
                  ) : (
                    screen.resourceCategories.map(({ category, items }) => (
                      <InventoryCategory
                        key={category.id}
                        category={category}
                        items={items}
                        displayFormat={screen.displayFormat}
                      />
                    ))
                  )}
                </div>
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
      )}
    </section>
  )
}
