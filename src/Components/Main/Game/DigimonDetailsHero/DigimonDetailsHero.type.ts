import type { DigimonSpeciesIdentityProps } from '@/Components/Main/Game/DigimonSpeciesIdentity'

export type DigimonDetailsHeroProps = DigimonSpeciesIdentityProps & {
  cp: number | null
  levelProgress: number
}
