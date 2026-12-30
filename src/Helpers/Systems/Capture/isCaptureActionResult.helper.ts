import type { CaptureRewards } from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import { isCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import type { StoredPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isRecord } from '../../Validation/isRecord.helper'
import { isCaptureCodeReward } from './isCaptureCodeReward.helper'

export type CaptureActionResult = {
  digimon: StoredCapturedDigimon
  rewards: CaptureRewards
  profile: StoredPlayerProfile
  spawnExpiresAt: number
}

function isCaptureRewards(value: unknown): value is CaptureRewards {
  if (!isRecord(value)) return false

  const rewardCounters = [
    'digitalEnergy',
    'speciesCode',
    'codeFragments',
    'experience',
    'firstSpeciesBonus',
    'dailyBonus',
    'noErrorsBonus'
  ] as const

  return (
    rewardCounters.every(
      (counter) =>
        typeof value[counter] === 'number' &&
        Number.isSafeInteger(value[counter]) &&
        value[counter] >= 0
    ) &&
    Array.isArray(value.fieldCodes) &&
    value.fieldCodes.every((reward) => isCaptureCodeReward(reward, 'field')) &&
    Array.isArray(value.attributeCodes) &&
    value.attributeCodes.every((reward) =>
      isCaptureCodeReward(reward, 'attribute')
    ) &&
    typeof value.patternDiscovered === 'boolean'
  )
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
