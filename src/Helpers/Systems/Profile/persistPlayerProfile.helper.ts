import type { PlayerProfile } from '../../../Types'
import { updatePlayerCloudProfile } from '../PlayerCloud/playerCloudStore.helper'

export async function persistPlayerProfile(
  profile: PlayerProfile
): Promise<void> {
  await updatePlayerCloudProfile(profile)
}
