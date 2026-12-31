import { getTexts } from '@/Helpers/Language'

import { EmptyState } from '@/Components/molecules/EmptyState'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { InventoryCategory } from '@/Components/organisms/InventoryCategory'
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
    <ContentPanel role="tabpanel">
      <ScrollArea>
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
            <EmptyState
              title={getTexts('GAME_INVENTORY_NO_ITEMS_TITLE')}
              description={getTexts('GAME_INVENTORY_NO_ITEMS_DESCRIPTION')}
            />
          )}
        </div>
      </ScrollArea>
    </ContentPanel>
  )
}
