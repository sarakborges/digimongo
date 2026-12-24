export type DigitalEncyclopediaSortMethod = 'name' | 'stage' | 'attribute'

export type DigitalEncyclopediaScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: DigitalEncyclopediaSortMethod
  sortDirection: 'ascending' | 'descending'
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: string) => void
}
