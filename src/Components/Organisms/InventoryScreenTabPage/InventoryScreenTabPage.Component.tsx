import type { InventoryScreenTabPageProps } from './InventoryScreenTabPage.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { InventoryCategory } from '@/Components/Organisms/InventoryCategory/Index'

import './InventoryScreenTabPage.Style.css'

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
