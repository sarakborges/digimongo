export type DigimonCollectionStoreState = {
  selectedDigimonId: string | null
  visibleDigimonIds: string[]
  selectDigimon: (id: string | null) => void
  setVisibleDigimonIds: (ids: string[]) => void
  reset: () => void
}
