import type { PlayerProfile } from '../../../Types'
import { updatePlayerCloudSection } from '../PlayerCloud/playerCloudStore.helper'

export async function persistPlayerProfile(
  profile: PlayerProfile
): Promise<void> {
  await updatePlayerCloudSection('profile', profile)
}
