import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

export type DigimonCollectionGridProps = {
  digimons: CapturedDigimon[]
  collectionCount: number
  speciesById: Record<string, DigimonSpecies>
  onSelect: (digimon: CapturedDigimon) => void
  displayFormat: 'table' | 'list'
}
