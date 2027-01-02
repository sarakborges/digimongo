import type { DigimonSpecies } from '@/Types/Index'

export type DigimonHeroProps = {
  displayName: string
  species?: DigimonSpecies
  onRequestRename?: () => void
  visualProgress?: number
  cp: number | null
}
