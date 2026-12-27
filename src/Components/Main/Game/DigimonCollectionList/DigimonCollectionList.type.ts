import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

export type DigimonCollectionListProps = {
  digimons: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  onSelect: (digimon: CapturedDigimon) => void
}
