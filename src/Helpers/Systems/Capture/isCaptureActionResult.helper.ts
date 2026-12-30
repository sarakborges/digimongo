import type { CaptureRewards } from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import { isCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import type { StoredPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isRecord } from '../../Validation/isRecord.helper'
import { isCaptureRewards } from './isCaptureRewards.helper'

export type CaptureActionResult = {
  digimon: StoredCapturedDigimon
  rewards: CaptureRewards
  profile: StoredPlayerProfile
  spawnExpiresAt: number
}

export function isCaptureActionResult(
  value: unknown
): value is CaptureActionResult {
  return (
    isRecord(value) &&
    isCapturedDigimon(value.digimon) &&
    isCaptureRewards(value.rewards) &&
    isPlayerProfile(value.profile) &&
    typeof value.spawnExpiresAt === 'number' &&
    Number.isSafeInteger(value.spawnExpiresAt) &&
    value.spawnExpiresAt >= 0
  )
}
