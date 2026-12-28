import type { CapturedDigimon, DigimonSpecies } from '@/Types'

export type DigimonCollectionGridEntryProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  onSelect: (digimon: CapturedDigimon) => void
}
