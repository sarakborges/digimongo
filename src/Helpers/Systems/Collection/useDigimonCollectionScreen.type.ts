import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonSpecies
} from '../../../Types'

export type UseDigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  sortPreferences?: DigimonCollectionSort
  onVisibleDigimonIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (
    preferences: DigimonCollectionSort
  ) => void | Promise<void>
}
