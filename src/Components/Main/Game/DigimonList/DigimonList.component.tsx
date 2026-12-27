import { DigimonListEntry } from '@/Components/Main/Game/DigimonListEntry'
import type { DigimonListProps } from '@/Components/Main/Game/DigimonList/DigimonList.type'

import '@/Components/Main/Game/DigimonList/DigimonList.style.css'

export function DigimonList<Value>({
  items,
  onSelect,
  fill = false
}: DigimonListProps<Value>) {
  return (
    <div
      className="digimon-list"
      data-fill={fill ? 'true' : undefined}
      role="list"
    >
      {items.map((item) => (
        <DigimonListEntry
          key={item.key}
          image={item.image}
          name={item.name}
          description={item.description}
          ariaLabel={item.ariaLabel}
          onClick={() => onSelect(item.value)}
        />
      ))}
    </div>
  )
}
