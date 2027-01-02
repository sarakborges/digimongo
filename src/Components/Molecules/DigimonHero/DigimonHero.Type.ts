import type { SpeciesIdentityProps } from '@/Components/Molecules/SpeciesIdentity/Index'

export type DigimonHeroProps = SpeciesIdentityProps & {
  cp: number | null
  levelProgress: number
}
