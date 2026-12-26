import type { PointOfInterestCooldownState } from './PointOfInterestCooldownState.type'

export function applyPointOfInterestCooldowns(
  state: PointOfInterestCooldownState
) {
  const now = Date.now()
  let nextCooldownExpiration = Number.POSITIVE_INFINITY

  Object.entries(state.cooldowns).forEach(([pointId, cooldownUntil]) => {
    const isAvailable = cooldownUntil <= now

    state.map.setFeatureState(
      { source: 'pois', id: pointId },
      { available: isAvailable }
    )

    if (!isAvailable) {
      nextCooldownExpiration = Math.min(
        nextCooldownExpiration,
        cooldownUntil
      )
    }
  })

  if (state.expirationTimeoutRef.current !== undefined) {
    window.clearTimeout(state.expirationTimeoutRef.current)
  }

  if (Number.isFinite(nextCooldownExpiration)) {
    state.expirationTimeoutRef.current = window.setTimeout(
      () => {
        state.setCooldownRefresh((current) => current + 1)
      },
      Math.max(nextCooldownExpiration - Date.now() + 25, 0)
    )
  } else {
    state.expirationTimeoutRef.current = undefined
  }
}
