import { CollapsibleListGroup } from '@/Components/molecules/CollapsibleListGroup'
import type { GroupedListProps } from '@/Components/molecules/GroupedList/GroupedList.type'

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
