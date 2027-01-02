import type { DigimonCollectionSortMethod } from '@/Types/Index'

export function getDigimonCollectionSortDefaultDirection(
  method: DigimonCollectionSortMethod
) {
  return method === 'name' || method === 'stage' ? 'ascending' : 'descending'
}
