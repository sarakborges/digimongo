import type { CaptureRewards } from '@/Types/Index'

import type { StoredCapturedDigimon } from '@/Helpers/Systems/Collection/StoredCapturedDigimon.Type'
import type { StoredPlayerProfile } from '@/Helpers/Systems/Profile/StoredPlayerProfile.Type'

export type CaptureActionResult = {
  digimon: StoredCapturedDigimon
  rewards: CaptureRewards
  profile: StoredPlayerProfile
  spawnExpiresAt: number
}
