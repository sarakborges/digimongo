import type { DigimonAttribute } from './DigimonAttribute.Type'

export type PlayerProfileStatistics = {
  totalDigimonsCaught: number
  speciesCaught: string[]
  fieldsCaught: string[]
  attributesCaught: DigimonAttribute[]
  fieldCaptureCounts: Record<string, number>
  attributeCaptureCounts: Partial<Record<DigimonAttribute, number>>
  digitamasHatched: number
  digitamasFound: number
  digimonsComposed: number
}
