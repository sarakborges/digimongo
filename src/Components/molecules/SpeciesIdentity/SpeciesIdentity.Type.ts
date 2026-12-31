import type { DigimonSpecies } from '@/Types'

export type SpeciesIdentityProps = {
  displayName: string
  species?: DigimonSpecies
  onRequestRename?: () => void
}
