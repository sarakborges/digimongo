import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { InventoryCategory } from '../InventoryCategory'
import { InventoryScreenControls } from '../InventoryScreenControls'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerInventory } from '../../../../Helpers/Systems/Inventory'
import { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'
import { usePlayerProfile } from '../../../../Helpers/Systems/Profile'

import './InventoryScreen.style.css'

type InventoryScreenProps = {
  onBack: () => void
}

export function InventoryScreen({ onBack }: InventoryScreenProps) {
  const inventory = usePlayerInventory()
  const { profile } = usePlayerProfile()
  const screen = useInventoryScreen(
    inventory.items,
    profile?.digitalEnergy ?? 0,
    profile?.codeFragments ?? 0
  )

  return (
    <section
      className="inventory-screen game-screen-surface"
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
        <div className="inventory-screen-content">
          {screen.categories.length > 0 ? (
            screen.categories.map(({ category, items }) => (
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
              description={getTexts('GAME_INVENTORY_NO_ITEMS_DESCRIPTION')}
            />
          )}
        </div>
      )}

      {inventory.status === 'ready' && (
        <InventoryScreenControls
          format={screen.displayFormat}
          sortMethod={screen.sortMethod}
          sortDirection={screen.sortDirection}
          onFormatChange={screen.setDisplayFormat}
          onSortChange={screen.handleSortChange}
        />
      )}
    </section>
  )
}
