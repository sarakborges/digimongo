import type { DigimonAttribute } from './DigimonAttribute.type'

export type PlayerProfileStatistics = {
  totalDigimonsCaught: number
  speciesCaught: string[]
  fieldsCaught: string[]
  attributesCaught: DigimonAttribute[]
  digitamasHatched: number
  digitamasFound: number
  digimonsComposed: number
}
