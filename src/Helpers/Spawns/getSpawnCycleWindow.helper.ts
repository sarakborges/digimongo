import type { SpawnCycleWindow, SpawnPoint, SpawnProfile } from '../../Types'

export function getSpawnCycleWindow(
  spawnPoint: Pick<SpawnPoint, 'scheduleOffsetSeconds'>,
  profile: Pick<
    SpawnProfile,
    'spawnIntervalSeconds' | 'encounterDurationSeconds'
  >,
  currentTime = Date.now()
): SpawnCycleWindow | null {
  const intervalMs = profile.spawnIntervalSeconds * 1000
  const durationMs = profile.encounterDurationSeconds * 1000
  const offsetMs = spawnPoint.scheduleOffsetSeconds * 1000

  if (!Number.isFinite(intervalMs) || intervalMs <= 0) {
    throw new RangeError('Spawn intervals must be finite and greater than zero.')
  }

  if (
    !Number.isFinite(durationMs) ||
    durationMs <= 0 ||
    durationMs > intervalMs
  ) {
    throw new RangeError(
      'Spawn duration must be greater than zero and no longer than its interval.'
    )
  }

  if (
    !Number.isFinite(offsetMs) ||
    offsetMs < 0 ||
    offsetMs >= intervalMs
  ) {
    throw new RangeError('Spawn point offsets must fall within their interval.')
  }

  if (!Number.isFinite(currentTime)) {
    throw new RangeError('The current time must be a finite timestamp.')
  }

  const cycleIndex = Math.floor((currentTime - offsetMs) / intervalMs)
  const startsAt = cycleIndex * intervalMs + offsetMs
  const expiresAt = startsAt + durationMs

  if (currentTime >= expiresAt) {
    return null
  }

  return { cycleIndex, startsAt, expiresAt }
}
