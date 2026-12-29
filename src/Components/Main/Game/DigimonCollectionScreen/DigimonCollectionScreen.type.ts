import type { CapturedDigimon } from '@/Types'

export type DigimonCollectionScreenProps = {
  hidden?: boolean
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleDigimonIdsChange: (ids: string[]) => void
}
