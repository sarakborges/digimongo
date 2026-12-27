import type { DigimonCollectionSortMethod } from '../../../Types'

export function getDigimonCollectionSortDefaultDirection(
  method: DigimonCollectionSortMethod
) {
  return method === 'name' || method === 'stage'
    ? 'ascending'
    : 'descending'
}
