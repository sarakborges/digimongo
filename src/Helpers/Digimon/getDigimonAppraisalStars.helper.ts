import type { DigimonIVs } from '../../Types'

function normalizeIV(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) {
    return 0
  }

  return Math.min(15, Math.max(0, Math.trunc(value)))
}

export function getDigimonAppraisalStars(ivs: DigimonIVs | undefined): number {
  const totalIVs =
    normalizeIV(ivs?.attack) +
    normalizeIV(ivs?.defense) +
    normalizeIV(ivs?.stamina)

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
