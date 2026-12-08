import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  onTrain: () => void
  onRequestRename?: () => void
}
