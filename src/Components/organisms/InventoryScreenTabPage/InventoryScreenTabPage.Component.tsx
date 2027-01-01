import { getTexts } from '@/Helpers/Language'

import { EmptyState } from '@/Components/molecules/EmptyState/Index'
import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import { InventoryCategory } from '@/Components/organisms/InventoryCategory/Index'
import '@/Components/organisms/InventoryScreenTabPage/InventoryScreenTabPage.Style.css'
import type { InventoryScreenTabPageProps } from '@/Components/organisms/InventoryScreenTabPage/InventoryScreenTabPage.Type'

export function InventoryScreenTabPage({
  categories
}: InventoryScreenTabPageProps) {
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
