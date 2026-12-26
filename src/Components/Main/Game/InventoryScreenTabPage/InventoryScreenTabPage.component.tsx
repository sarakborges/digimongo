import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { InventoryCategory } from '../InventoryCategory'
import type { InventoryScreenTabPageProps } from './InventoryScreenTabPage.type'

import { getTexts } from '../../../../Helpers/Language'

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
        contentSpacing="screen"
        contentGap="relaxed"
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
