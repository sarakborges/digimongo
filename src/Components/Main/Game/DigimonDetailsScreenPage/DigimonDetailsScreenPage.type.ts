import type { ReactNode } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'

export type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  backdrop?: ReactNode
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  onTrain: () => Promise<boolean>
  onRequestRename?: () => void
}
