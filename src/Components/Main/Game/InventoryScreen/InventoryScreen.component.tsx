import { GameListControls } from '../../../../DesignSystem/GameListControls'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { InventoryCategory } from '../InventoryCategory'
import { InventoryResources } from '../InventoryResources'
import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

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
  const screen = useInventoryScreen(inventory.items)
  const sortOptions = [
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
  const sortLabel =
    sortOptions.find((option) => option.value === screen.sortMethod)?.label ??
    getTexts('GAME_INVENTORY_SORT_NAME')
  const sortDirectionLabel = getTexts(
    screen.sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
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
          <h2>{getTexts('GAME_INVENTORY_ERROR_TITLE')}</h2>
          <p>{getTexts('GAME_INVENTORY_ERROR_DESCRIPTION')}</p>
        </div>
      )}

      {inventory.status === 'ready' && (
        <div className="inventory-screen-content">
          <InventoryResources
            digitalEnergy={profile?.digitalEnergy ?? 0}
            codeFragments={profile?.codeFragments ?? 0}
            displayFormat={screen.displayFormat}
          />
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
        <GameListControls
          format={screen.displayFormat}
          sortValue={screen.sortMethod}
          sortDirection={screen.sortDirection}
          sortOptions={sortOptions}
          sortMenuLabel={getTexts('GAME_INVENTORY_SORT_MENU_LABEL')}
          sortButtonLabel={getTexts('GAME_COLLECTION_SORT_BUTTON_LABEL', {
            '{{METHOD}}': sortLabel,
            '{{DIRECTION}}': sortDirectionLabel
          })}
          viewButtonLabel={getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
            '{{FORMAT}}': getTexts(
              screen.displayFormat === 'table'
                ? 'GAME_COLLECTION_VIEW_LIST'
                : 'GAME_COLLECTION_VIEW_TABLE'
            )
          })}
          onFormatChange={screen.setDisplayFormat}
          onSortChange={screen.handleSortChange}
        />
      )}
    </section>
  )
}
