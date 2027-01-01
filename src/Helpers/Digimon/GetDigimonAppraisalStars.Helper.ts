import { normalizeDigimonIV } from './NormalizeDigimonIV.Helper'

import type { DigimonIVs } from '@/Types/Index'

export function getDigimonAppraisalStars(ivs: DigimonIVs | undefined): number {
  const totalIVs =
    normalizeDigimonIV(ivs?.attack) +
    normalizeDigimonIV(ivs?.defense) +
    normalizeDigimonIV(ivs?.stamina)

  if (totalIVs >= 37) {
    return 3
  }

  if (totalIVs >= 30) {
    return 2
  }

  if (totalIVs >= 23) {
    return 1
  }

  return 0
}
