import type {
  CapturedDigimon,
  DigimonCollectionSortMethod
} from '@/Types'

export type DigimonCollectionDigimonPageProps = {
  collectionCount: number
  displayFormat: 'table' | 'list'
  visibleDigimons: CapturedDigimon[]
  sortMethod: DigimonCollectionSortMethod
  onSelect: (digimon: CapturedDigimon) => void
}
