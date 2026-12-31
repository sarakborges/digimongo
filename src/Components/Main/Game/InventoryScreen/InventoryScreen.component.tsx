import { getTexts } from '@/Helpers/Language'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'
import {
  type InventoryScreenTab,
  useInventoryScreen
} from '@/Helpers/Systems/Inventory'

import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import { GameTabs } from '@/Components/Main/Game/GameTabs'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import type { InventoryScreenProps } from '@/Components/Main/Game/InventoryScreen/InventoryScreen.type'
import { InventoryScreenControls } from '@/Components/Main/Game/InventoryScreenControls'
import { InventoryScreenStatus } from '@/Components/Main/Game/InventoryScreenStatus'
import { InventoryScreenTabPage } from '@/Components/Main/Game/InventoryScreenTabPage'

const inventoryTabValues: readonly InventoryScreenTab[] = ['items', 'resources']

export function InventoryScreen({ onBack }: InventoryScreenProps) {
  const screen = useInventoryScreen()
  const tabs: GameTabOption<InventoryScreenTab>[] = [
    { value: 'items', label: getTexts('GAME_INVENTORY_TAB_ITEMS') },
    { value: 'resources', label: getTexts('GAME_INVENTORY_TAB_RESOURCES') }
  ]
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: inventoryTabValues,
    onNavigate: screen.setActiveTab
  })

  return (
    <GameScreenLayout
      data-enter-animation="slide-up"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_INVENTORY_BACK_LABEL')}
          onClick={onBack}
        />
      }
      tabs={
        <GameTabs
          activeTab={screen.activeTab}
          tabs={tabs}
          ariaLabel={getTexts('GAME_INVENTORY_TABS_LABEL')}
          onChange={swipe.navigateTo}
        />
      }
      controls={
        screen.status === 'ready' ? (
          <InventoryScreenControls
            format={screen.displayFormat}
            sortMethod={screen.sortMethod}
            sortDirection={screen.sortDirection}
            onFormatChange={screen.setDisplayFormat}
            onSortChange={screen.handleSortChange}
          />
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
      <InventoryScreenStatus status={screen.status} />
      {screen.status === 'ready' && (
        <GameSwipePages
          items={inventoryTabValues}
          activeIndex={inventoryTabValues.indexOf(screen.activeTab)}
          pageStyle={swipe.pageStyle}
          onTransitionEnd={swipe.handleTransitionEnd}
          renderPage={(tab) => (
            <InventoryScreenTabPage
              tab={tab}
              itemCategories={screen.itemCategories}
              resourceCategories={screen.resourceCategories}
              displayFormat={screen.displayFormat}
            />
          )}
        />
      )}
    </GameScreenLayout>
  )
}
