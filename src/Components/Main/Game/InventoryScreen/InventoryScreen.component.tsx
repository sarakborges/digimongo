import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameScreenState } from '../GameScreenState'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { InventoryScreenControls } from '../InventoryScreenControls'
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
      className="inventory-screen game-screen-surface"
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
          onChange={screen.setActiveTab}
        />
      }
      controls={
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
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
    >
      {inventory.status === 'loading' && (
        <GameScreenState
          variant="loading"
          message={getTexts('GAME_INVENTORY_LOADING')}
        />
      )}
      {inventory.status === 'error' && (
        <GameScreenState
          variant="error"
          title={getTexts('GAME_INVENTORY_ERROR_TITLE')}
          description={getTexts('GAME_INVENTORY_ERROR_DESCRIPTION')}
        />
      )}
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
