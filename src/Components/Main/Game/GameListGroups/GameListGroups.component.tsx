import { GameListGroup } from '@/Components/Main/Game/GameListGroup'
import type { GameListGroupsProps } from '@/Components/Main/Game/GameListGroups/GameListGroups.type'

export function GameListGroups<Item>({
  groups,
  renderItems
}: GameListGroupsProps<Item>) {
  return (
    <>
      {groups.map(({ label, items }) => (
        <GameListGroup key={label} label={label || undefined}>
          {renderItems(items)}
        </GameListGroup>
      ))}
    </>
  )
}
