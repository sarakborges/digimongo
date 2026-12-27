import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../../Types'

export type DigimonCollectionScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: DigimonCollectionSortMethod
  sortDirection: DigimonCollectionSortDirection
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: DigimonCollectionSortMethod) => void
}
