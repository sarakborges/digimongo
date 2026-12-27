import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import '@/Components/Main/Game/DigimonList/DigimonList.style.css'
import type { DigimonListProps } from '@/Components/Main/Game/DigimonList/DigimonList.type'
import { DigimonListEntry } from '@/Components/Main/Game/DigimonListEntry'
import { GameListGroup } from '@/Components/Main/Game/GameListGroup'

export function DigimonList<Value>({
  items,
  onSelect,
  fill = false
}: DigimonListProps<Value>) {
  const groups = groupSortedItems(items, (item) => item.group ?? '')

  return (
    <div
      className="digimon-list"
      data-fill={fill ? 'true' : undefined}
      role="list"
    >
      {groups.map(({ label, items: groupItems }) => (
        <GameListGroup key={label} label={label || undefined}>
          {groupItems.map((item) => (
            <DigimonListEntry
              key={item.key}
              image={item.image}
              name={item.name}
              description={item.description}
              ariaLabel={item.ariaLabel}
              onClick={() => onSelect(item.value)}
            />
          ))}
        </GameListGroup>
      ))}
    </div>
  )
}
