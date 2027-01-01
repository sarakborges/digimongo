import type { SortDirection } from './Sort.type'

export type DigimonCollectionSortMethod = 'recent' | 'name' | 'stage' | 'cp'

export type DigimonCollectionSortDirection = SortDirection

export type DigimonCollectionSort = {
  method: DigimonCollectionSortMethod
  direction: DigimonCollectionSortDirection
}
