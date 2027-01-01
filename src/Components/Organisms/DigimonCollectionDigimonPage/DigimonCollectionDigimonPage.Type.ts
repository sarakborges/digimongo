import type {
  CapturedDigimon,
  DigimonCollectionSortMethod
} from '@/Types/Index'

export type DigimonCollectionDigimonPageProps = {
  collectionCount: number
  visibleDigimons: CapturedDigimon[]
  sortMethod: DigimonCollectionSortMethod
}
