import type { SortDirection } from '../../../Types'

export function getNextSortDirection<Value extends string>(
  currentMethod: Value,
  currentDirection: SortDirection,
  nextMethod: Value,
  defaultDirection: SortDirection = 'ascending'
): SortDirection {
  if (currentMethod !== nextMethod) return defaultDirection

  return currentDirection === 'ascending' ? 'descending' : 'ascending'
}
