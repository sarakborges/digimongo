import { getTexts } from '@/Helpers/Language'

import { DigimonCollectionEmptyState } from '@/Components/Main/Game/DigimonCollectionEmptyState'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { InventoryCategory } from '@/Components/Main/Game/InventoryCategory'
import '@/Components/Main/Game/InventoryScreenTabPage/InventoryScreenTabPage.style.css'
import type { InventoryScreenTabPageProps } from '@/Components/Main/Game/InventoryScreenTabPage/InventoryScreenTabPage.type'


export function InventoryScreenTabPage({
  tab,
  itemCategories,
  resourceCategories,
  displayFormat
}: InventoryScreenTabPageProps) {
  const categories = tab === 'items' ? itemCategories : resourceCategories

  return (
    <GameScreenContentPanel role="tabpanel">
      <GameScreenScrollArea>
        <div className="inventory-screen-categories">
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
        </div>
      </GameScreenScrollArea>
    </GameScreenContentPanel>
  )
}
