import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { GameDataTable } from '@/DesignSystem/GameDataTable'

import type { GameDataGridProps } from '@/Components/Main/Game/GameDataGrid/GameDataGrid.type'
import { GameListGroups } from '@/Components/Main/Game/GameListGroups'

export function GameDataGrid<Item>({
  items,
  getGroupLabel,
  getKey,
  renderItem
}: GameDataGridProps<Item>) {
  const groups = groupSortedItems(items, getGroupLabel)

  return (
    <GameListGroups
      groups={groups}
      renderItems={(groupItems) => (
        <GameDataTable
          items={groupItems}
          getKey={getKey}
          renderItem={renderItem}
        />
      )}
    />
  )
}
