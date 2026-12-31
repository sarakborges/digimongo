import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'
import {
  type InventoryScreenTab,
  type InventorySortMethod,
  useInventoryScreen
} from '@/Helpers/Systems/Inventory/Index'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import { SwipePages } from '@/Components/molecules/SwipePages'
import { TabBar } from '@/Components/molecules/TabBar'
import type { TabOption } from '@/Components/molecules/TabBar'
import { InventoryScreenStatus } from '@/Components/molecules/InventoryScreenStatus/Index'
import { ListViewControls } from '@/Components/molecules/ListViewControls'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen'
import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'
import { InventoryScreenTabPage } from '@/Components/organisms/InventoryScreenTabPage'

const inventoryTabValues: readonly InventoryScreenTab[] = ['items', 'resources']

export function InventoryScreen() {
  const screen = useInventoryScreen()
  const handleOpenMenu = useGameNavigationStore(
    (state) => state.handleOpenMenu
  )
  const tabs: TabOption<InventoryScreenTab>[] = [
    { value: 'items', label: getTexts('GAME_INVENTORY_TAB_ITEMS') },
    { value: 'resources', label: getTexts('GAME_INVENTORY_TAB_RESOURCES') }
  ]
  const sortOptions: ListSortOption<InventorySortMethod>[] = [
    {
      value: 'name',
      label: getTexts('GAME_INVENTORY_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'quantity',
      label: getTexts('GAME_INVENTORY_SORT_QUANTITY'),
      icon: <FaArrowDownWideShort aria-hidden="true" />
    }
  ]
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
        screen.status === 'ready' ? (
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
        ) : null
      }
      data-touch-action="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
    >
      {screen.status !== 'ready' && (
        <InventoryScreenStatus status={screen.status} />
      )}
      {screen.status === 'ready' && (
        <SwipePages
          items={inventoryTabValues}
          activeIndex={inventoryTabValues.indexOf(screen.activeTab)}
          pageStyle={swipe.pageStyle}
          onTransitionEnd={swipe.handleTransitionEnd}
          renderPage={(tab) => (
            <InventoryScreenTabPage
              categories={
                tab === 'items'
                  ? screen.itemCategories
                  : screen.resourceCategories
              }
              displayFormat={screen.displayFormat}
            />
          )}
        />
      )}
    </ScreenLayout>
  )
}
