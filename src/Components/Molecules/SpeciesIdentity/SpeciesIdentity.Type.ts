import type { DigimonSpecies } from '@/Types/Index'

export type SpeciesIdentityProps = {
  displayName: string
  species?: DigimonSpecies
  onRequestRename?: () => void
  visualProgress?: number
}
