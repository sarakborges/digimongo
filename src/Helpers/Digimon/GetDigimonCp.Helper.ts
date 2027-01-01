import { calculateDigimonCp } from './CalculateDigimonCp.Helper'

import type { DigimonIVs, DigimonSpecies } from '@/Types/Index'

export function getDigimonCp(
  species: DigimonSpecies | undefined,
  values: { level?: number; ivs?: DigimonIVs }
): number | null {
  if (!species || values.level === undefined) {
    return null
  }

  return calculateDigimonCp(species, values.ivs ?? {}, values.level)
}
