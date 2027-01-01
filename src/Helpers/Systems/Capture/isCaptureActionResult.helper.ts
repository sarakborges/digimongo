import type { CaptureActionResult } from './CaptureActionResult.Type'
import { isCaptureRewards } from './IsCaptureRewards.Helper'

import { isCapturedDigimon } from '@/Helpers/Systems/Collection/IsCapturedDigimon.Helper'
import { isPlayerProfile } from '@/Helpers/Systems/Profile/IsPlayerProfile.Helper'
import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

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
