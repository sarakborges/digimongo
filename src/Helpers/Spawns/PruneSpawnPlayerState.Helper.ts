import type { SpawnPlayerState } from '@/Types/Index'

export function pruneSpawnPlayerState(
  state: SpawnPlayerState,
  currentTime: number
): SpawnPlayerState {
  const encounters = Object.fromEntries(
    Object.entries(state.encounters).filter(
      ([, saved]) => saved.expiresAt > currentTime
    )
  )
  const dismissed = Object.fromEntries(
    Object.entries(state.dismissed).filter(
      ([, expiresAt]) => expiresAt > currentTime
    )
  )

  if (
    Object.keys(encounters).length === Object.keys(state.encounters).length &&
    Object.keys(dismissed).length === Object.keys(state.dismissed).length
  ) {
    return state
  }

  return { encounters, dismissed }
}
