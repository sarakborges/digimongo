import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'

export type DigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  hidden?: boolean
  sortPreferences?: DigimonCollectionSort
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleDigimonIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (preferences: DigimonCollectionSort) => void
}
