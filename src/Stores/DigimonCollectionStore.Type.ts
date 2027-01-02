export type DigimonCollectionStoreState = {
  selectedDigimonId: string | null
  visibleDigimonIds: string[]
  displayFormat: 'table' | 'list'
  selectDigimon: (id: string | null) => void
  setVisibleDigimonIds: (ids: string[]) => void
  setDisplayFormat: (format: 'table' | 'list') => void
  navigateSelectedDigimon: (direction: -1 | 1) => void
  reset: () => void
}
