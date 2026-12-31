import type { SpeciesIdentityProps } from '@/Components/molecules/SpeciesIdentity'

export type DigimonHeroProps = SpeciesIdentityProps & {
  cp: number | null
  levelProgress: number
}
