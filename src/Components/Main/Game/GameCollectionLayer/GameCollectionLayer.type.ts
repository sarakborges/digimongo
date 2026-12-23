import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonEvolutionSelection,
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
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  selectedIndex: number
  visibleCount: number
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (sort: DigimonCollectionSort) => void
  onTrain: () => Promise<boolean>
  onEvolve: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  onRename: (digimonId: string, nickname: string) => Promise<boolean>
  onBackFromDetails: () => void
  onDecompose: () => Promise<boolean>
  onNavigate: (direction: -1 | 1) => void
}
