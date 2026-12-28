import type { CapturedDigimon, DigimonEvolutionSelection } from '@/Types'

export type GameCollectionLayerProps = {
  screen: 'collection' | 'details' | null
  selectedDigimon?: CapturedDigimon
  previousDigimon?: CapturedDigimon
  nextDigimon?: CapturedDigimon
  selectedIndex: number
  visibleCount: number
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleIdsChange: (ids: string[]) => void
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
