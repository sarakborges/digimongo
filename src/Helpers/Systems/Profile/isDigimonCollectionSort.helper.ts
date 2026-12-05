import type { DigimonCollectionSort } from '../../../Types'

export function isDigimonCollectionSort(
  value: unknown
): value is DigimonCollectionSort {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const sort = value as Record<string, unknown>

  return (
    (sort.method === 'recent' ||
      sort.method === 'name' ||
      sort.method === 'cp') &&
    (sort.direction === 'ascending' || sort.direction === 'descending')
  )
}
