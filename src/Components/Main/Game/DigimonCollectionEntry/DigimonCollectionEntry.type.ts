import type { CapturedDigimon, DigimonSpecies } from '@/Types'

export type DigimonCollectionEntryProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  onSelect: (digimon: CapturedDigimon) => void
}
