import type { CaptureActionResult } from './CaptureActionResult.type'
import { isRecord } from '../../Validation/isRecord.helper'
import { isCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import { isPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isCaptureRewards } from './isCaptureRewards.helper'

export type { CaptureActionResult }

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
