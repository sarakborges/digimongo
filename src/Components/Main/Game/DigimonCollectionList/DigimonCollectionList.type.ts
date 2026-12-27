import type {
  CapturedDigimon,
  DigimonCollectionSortMethod,
  DigimonSpecies
} from '@/Types'

export type DigimonCollectionListProps = {
  digimons: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  sortMethod: DigimonCollectionSortMethod
  onSelect: (digimon: CapturedDigimon) => void
}
