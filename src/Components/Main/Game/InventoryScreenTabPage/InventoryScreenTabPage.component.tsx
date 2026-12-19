import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { InventoryCategory } from '../InventoryCategory'

import { getTexts } from '../../../../Helpers/Language'
import type {
  useInventoryScreen
} from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

import './InventoryScreenTabPage.style.css'

type InventoryScreenTabPageProps = {
  tab: 'items' | 'resources'
  itemCategories: ReturnType<typeof useInventoryScreen>['itemCategories']
  resourceCategories: ReturnType<typeof useInventoryScreen>['resourceCategories']
  displayFormat: 'table' | 'list'
}

export function InventoryScreenTabPage({
  tab,
  itemCategories,
  resourceCategories,
  displayFormat
}: InventoryScreenTabPageProps) {
  const categories = tab === 'items' ? itemCategories : resourceCategories

  return (
    <GameScreenScrollArea
      className="inventory-screen-content game-screen-tab-panel"
      gutter="wide"
    >
      {categories.length > 0 ? (
        categories.map(({ category, items }) => (
          <InventoryCategory
            key={category.id}
            category={category}
            items={items}
            displayFormat={displayFormat}
          />
        ))
      ) : (
        <DigimonCollectionEmptyState
          title={getTexts('GAME_INVENTORY_NO_ITEMS_TITLE')}
          description={getTexts('GAME_INVENTORY_NO_ITEMS_DESCRIPTION')}
        />
      )}
    </GameScreenScrollArea>
  )
}
