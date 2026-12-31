import type { DigimonSpeciesIdentityProps } from '@/Components/Main/Game/DigimonSpeciesIdentity'

export type DigimonHeroProps = DigimonSpeciesIdentityProps & {
  cp: number | null
  levelProgress: number
}
