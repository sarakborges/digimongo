import type {
  CapturedDigimon,
  DigimonCollectionSortMethod,
  DigimonSpecies
} from '@/Types'

export type DigimonCollectionGridProps = {
  digimons: CapturedDigimon[]
  collectionCount: number
  speciesById: Record<string, DigimonSpecies>
  sortMethod: DigimonCollectionSortMethod
  onSelect: (digimon: CapturedDigimon) => void
  displayFormat: 'table' | 'list'
}
