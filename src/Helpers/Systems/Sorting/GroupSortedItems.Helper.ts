import type { SortedItemGroup } from './SortedItemGroup.Type'

export function groupSortedItems<Value>(
  items: readonly Value[],
  getLabel: (item: Value) => string
): SortedItemGroup<Value>[] {
  const groups = new Map<string, Value[]>()

  for (const item of items) {
    const label = getLabel(item)
    const group = groups.get(label) ?? []

    group.push(item)
    groups.set(label, group)
  }

  return [...groups].map(([label, items]) => ({ label, items }))
}
