import { GameScreenBackButton } from '../GameScreenBackButton'
import { InventoryScreenStatus } from '../InventoryScreenStatus'
import { InventoryScreenTabs } from '../InventoryScreenTabs'

import { GameScreenLayout } from '../GameScreenLayout'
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

  return (
    <GameScreenLayout
      className="inventory-screen game-screen-surface"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_INVENTORY_BACK_LABEL')}
          onClick={onBack}
        />
      }
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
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
