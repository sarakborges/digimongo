import type { DigimonSpecies } from '../../../../Types'

export type DigimonSpeciesIdentityProps = {
  displayName: string
  species?: DigimonSpecies
  onRequestRename?: () => void
}
