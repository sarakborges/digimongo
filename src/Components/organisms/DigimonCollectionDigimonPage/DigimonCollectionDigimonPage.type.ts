import type {
  CapturedDigimon,
  DigimonCollectionSortMethod
} from '@/Types'

export type DigimonCollectionDigimonPageProps = {
  collectionCount: number
  visibleDigimons: CapturedDigimon[]
  sortMethod: DigimonCollectionSortMethod
}
