import type { DigimonCollectionSort } from '../../../Types'

export function isDigimonCollectionSort(
  value: unknown
): value is DigimonCollectionSort {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('method' in value) ||
    !('direction' in value)
  ) {
    return false
  }

  return (
    (value.method === 'recent' ||
      value.method === 'name' ||
      value.method === 'cp') &&
    (value.direction === 'ascending' || value.direction === 'descending')
  )
}
