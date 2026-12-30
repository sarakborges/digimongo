import type { CaptureRewards } from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/StoredCapturedDigimon.type'
import type { StoredPlayerProfile } from '../Profile/StoredPlayerProfile.type'

export type CaptureActionResult = {
  digimon: StoredCapturedDigimon
  rewards: CaptureRewards
  profile: StoredPlayerProfile
  spawnExpiresAt: number
}
