import type { SortedItemGroup } from './SortedItemGroup.Type'

export function groupSortedItems<Value>(
  items: readonly Value[],
  getLabel: (item: Value) => string
): SortedItemGroup<Value>[] {
  const groups: SortedItemGroup<Value>[] = []

  for (const item of items) {
    const label = getLabel(item)
    const currentGroup = groups[groups.length - 1]

    if (currentGroup?.label === label) {
      currentGroup.items.push(item)
      continue
    }

    groups.push({ label, items: [item] })
  }

  return groups
}
