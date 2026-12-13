export type DigimonCollectionSortMethod = 'recent' | 'name' | 'cp'

export type DigimonCollectionSortDirection = 'ascending' | 'descending'

export type DigimonCollectionSort = {
  method: DigimonCollectionSortMethod
  direction: DigimonCollectionSortDirection
}
