import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { InventoryScreenControls } from '../InventoryScreenControls'
import { InventoryScreenStatus } from '../InventoryScreenStatus'
import { InventoryScreenTabs } from '../InventoryScreenTabs'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'
import { usePlayerInventory } from '../../../../Helpers/Systems/Inventory'
import {
  type InventoryScreenTab,
  useInventoryScreen
} from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'
import { usePlayerProfile } from '../../../../Helpers/Systems/Profile'

import './InventoryScreen.style.css'

const inventoryTabValues: readonly InventoryScreenTab[] = ['items', 'resources']

type InventoryScreenProps = {
  onBack: () => void
}

export function InventoryScreen({ onBack }: InventoryScreenProps) {
  const inventory = usePlayerInventory()
  const { profile } = usePlayerProfile()
  const screen = useInventoryScreen(
    inventory.items,
    profile?.availableGifts ?? 0,
    profile?.digitalEnergy ?? 0,
    profile?.codeFragments ?? 0,
    profile?.speciesCodes ?? {},
    profile?.fieldCodes ?? {},
    profile?.attributeCodes ?? {}
  )
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: inventoryTabValues,
    onNavigate: screen.setActiveTab
  })
  const tabs: GameTabOption<InventoryScreenTab>[] = [
    { value: 'items', label: getTexts('GAME_INVENTORY_TAB_ITEMS') },
    { value: 'resources', label: getTexts('GAME_INVENTORY_TAB_RESOURCES') }
  ]

  return (
    <GameScreenLayout
      className="inventory-screen game-screen-surface"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_INVENTORY_BACK_LABEL')}
          onClick={onBack}
        />
      }
      tabs={
        inventory.status === 'ready' ? (
          <GameTabs
            activeTab={screen.activeTab}
            tabs={tabs}
            ariaLabel={getTexts('GAME_INVENTORY_TABS_LABEL')}
            onChange={screen.setActiveTab}
          />
        ) : null
      }
      controlButtons={
        inventory.status === 'ready' ? (
          <InventoryScreenControls
            format={screen.displayFormat}
            sortMethod={screen.sortMethod}
            sortDirection={screen.sortDirection}
            onFormatChange={screen.setDisplayFormat}
            onSortChange={screen.handleSortChange}
          />
        ) : null
      }
    >
      <InventoryScreenStatus status={inventory.status} />
      {inventory.status === 'ready' && (
        <InventoryScreenTabs
          screen={screen}
          pageStyle={swipe.pageStyle}
          interactionClass={swipe.interactionClass}
          onTransitionEnd={swipe.handleTransitionEnd}
        />
      )}
    </GameScreenLayout>
  )
}
