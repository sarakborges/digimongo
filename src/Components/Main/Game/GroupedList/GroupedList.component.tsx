import { CollapsibleListGroup } from '@/Components/Main/Game/CollapsibleListGroup'
import type { GroupedListProps } from '@/Components/Main/Game/GroupedList/GroupedList.type'

export function GroupedList<Item>({
  groups,
  renderItems
}: GroupedListProps<Item>) {
  return (
    <>
      {groups.map(({ label, items }) => (
        <CollapsibleListGroup key={label} label={label || undefined}>
          {renderItems(items)}
        </CollapsibleListGroup>
      ))}
    </>
  )
}
