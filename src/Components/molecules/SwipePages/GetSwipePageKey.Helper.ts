export function getSwipePageKey<Item>(
  item: Item,
  index: number
): string | number {
  if (typeof item === 'string' || typeof item === 'number') return item

  if (typeof item === 'object' && item !== null && 'id' in item) {
    const id = item.id
    if (typeof id === 'string' || typeof id === 'number') return id
  }

  return index
}
