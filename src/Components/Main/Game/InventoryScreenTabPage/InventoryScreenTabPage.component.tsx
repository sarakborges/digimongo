import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { InventoryCategory } from '../InventoryCategory'

import { getTexts } from '../../../../Helpers/Language'
import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

import './InventoryScreenTabPage.style.css'

type InventoryScreenState = ReturnType<typeof useInventoryScreen>
type InventoryCategoryGroup = InventoryScreenState['itemCategories'][number]

type InventoryScreenTabPageProps = {
  tab: 'items' | 'resources'
  itemCategories: InventoryCategoryGroup[]
  resourceCategories: InventoryCategoryGroup[]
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
    <GameScreenContentPanel role="tabpanel">
      <GameScreenScrollArea
        className="inventory-screen-content"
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
    </GameScreenContentPanel>
  )
}
