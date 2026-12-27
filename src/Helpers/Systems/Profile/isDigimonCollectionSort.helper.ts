import type { DigimonCollectionSort } from '../../../Types'

export function isDigimonCollectionSort(
  value: unknown
): value is DigimonCollectionSort {
  if (typeof value !== 'object' || value === null || !('method' in value)) {
    return false
  }

  const hasValidMethod =
    value.method === 'recent' ||
    value.method === 'name' ||
    value.method === 'stage' ||
    value.method === 'cp'
  const hasValidDirection =
    !('direction' in value) ||
    value.direction === 'ascending' ||
    value.direction === 'descending'

  return hasValidMethod && hasValidDirection
}
