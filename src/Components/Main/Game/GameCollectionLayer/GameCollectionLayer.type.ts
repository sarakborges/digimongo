import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'

export type GameCollectionLayerProps = {
  screen: 'collection' | 'details' | null
  collection: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  sortPreferences?: DigimonCollectionSort
  selectedDigimon?: CapturedDigimon
  previousDigimon?: CapturedDigimon
  nextDigimon?: CapturedDigimon
  digitalEnergy: number
  speciesCodes: Record<string, number>
  selectedIndex: number
  visibleCount: number
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (sort: DigimonCollectionSort) => void
  onTrain: () => void
  onRename: (digimonId: string, nickname: string) => void
  onBackFromDetails: () => void
  onDecompose: () => void
  onNavigate: (direction: -1 | 1) => void
}
