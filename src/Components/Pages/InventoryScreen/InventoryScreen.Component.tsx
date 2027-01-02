import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'
import {
  getInventorySortOptions,
  useInventoryScreen
} from '@/Helpers/Systems/Inventory/Index'
import type { InventoryScreenTab } from '@/Helpers/Systems/Inventory/Inventory.Type'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { ListViewControls } from '@/Components/Molecules/ListViewControls/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { TabBar } from '@/Components/Molecules/TabBar/Index'
import type { TabOption } from '@/Components/Molecules/TabBar/Index'
import { InventoryTabContent } from '@/Components/Organisms/InventoryTabContent/Index'
import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

const inventoryTabValues: readonly InventoryScreenTab[] = ['items', 'resources']

export function InventoryScreen() {
  const screen = useInventoryScreen()
  const handleOpenMenu = useGameNavigationStore((state) => state.handleOpenMenu)
  const tabs: TabOption<InventoryScreenTab>[] = [
    { value: 'items', label: getTexts('GAME_INVENTORY_TAB_ITEMS') },
    { value: 'resources', label: getTexts('GAME_INVENTORY_TAB_RESOURCES') }
  ]
  const sortOptions = getInventorySortOptions()
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: inventoryTabValues,
    onNavigate: screen.setActiveTab
  })

  return (
    <ScreenLayout
      data-enter-animation="slide-up"
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_INVENTORY_BACK_LABEL')}
          onClick={handleOpenMenu}
        />
      }
      tabs={
        <TabBar
          activeTab={screen.activeTab}
          tabs={tabs}
          ariaLabel={getTexts('GAME_INVENTORY_TABS_LABEL')}
          onChange={swipe.navigateTo}
        />
      }
      controls={
        screen.status === 'error' ? null : (
          <ListViewControls
            format={screen.displayFormat}
            onFormatChange={screen.setDisplayFormat}
          >
            <ListSortScreen
              sortValue={screen.sortMethod}
              sortDirection={screen.sortDirection}
              sortOptions={sortOptions}
              sortMenuLabel={getTexts('GAME_INVENTORY_SORT_MENU_LABEL')}
              onSortChange={screen.handleSortChange}
            />
          </ListViewControls>
        )
      }
      data-touch-action="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
    >
      <SwipePages
        items={inventoryTabValues}
        activeIndex={inventoryTabValues.indexOf(screen.activeTab)}
        pageStyle={swipe.pageStyle}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) =>
          tab === 'items' && screen.status === 'error' ? (
            <EmptyState
              title={getTexts('GAME_INVENTORY_ERROR_TITLE')}
              description={getTexts('GAME_INVENTORY_ERROR_DESCRIPTION')}
            />
          ) : (
            <InventoryTabContent
              categories={
                tab === 'items'
                  ? screen.itemCategories
                  : screen.resourceCategories
              }
            />
          )
        }
      />
    </ScreenLayout>
  )
}
