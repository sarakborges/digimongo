import type {
  DigitalEncyclopediaSortMethod,
  SortDirection
} from '../../../../Types'

export type DigitalEncyclopediaScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: DigitalEncyclopediaSortMethod
  sortDirection: SortDirection
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: DigitalEncyclopediaSortMethod) => void
}
