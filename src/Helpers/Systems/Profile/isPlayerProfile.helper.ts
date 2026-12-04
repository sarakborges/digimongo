import type { PlayerProfile } from '../../../Types'

export function isPlayerProfile(value: unknown): value is PlayerProfile {
  if (typeof value !== 'object' || value === null || !('name' in value)) {
    return false
  }

  return typeof value.name === 'string' && value.name.trim().length > 0
}
