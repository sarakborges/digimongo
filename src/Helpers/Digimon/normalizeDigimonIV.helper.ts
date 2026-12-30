export function normalizeDigimonIV(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) {
    return 0
  }

  return Math.min(15, Math.max(0, Math.trunc(value)))
}
