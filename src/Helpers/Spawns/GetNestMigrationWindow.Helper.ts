export type NestMigrationWindow = {
  periodIndex: number
  startsAt: number
  endsAt: number
}

export const NEST_MIGRATION_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000

export function getNestMigrationWindow(
  currentTime = Date.now()
): NestMigrationWindow {
  if (!Number.isFinite(currentTime)) {
    throw new RangeError('Nest migration time must be a finite timestamp.')
  }

  // Unix epoch started on Thursday, so each period begins Thursday at 00:00 UTC.
  const periodIndex = Math.floor(currentTime / NEST_MIGRATION_INTERVAL_MS)
  const startsAt = periodIndex * NEST_MIGRATION_INTERVAL_MS

  return {
    periodIndex,
    startsAt,
    endsAt: startsAt + NEST_MIGRATION_INTERVAL_MS
  }
}
