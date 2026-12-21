import type { CaptureRewards } from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import { isCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import type { StoredPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isPlayerProfile } from '../Profile/isPlayerProfile.helper'

export type CaptureActionResult = {
  digimon: StoredCapturedDigimon
  rewards: CaptureRewards
  profile: StoredPlayerProfile
  spawnExpiresAt: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isCaptureCodeReward(
  value: unknown,
  key: 'field' | 'attribute'
): boolean {
  return (
    isRecord(value) &&
    typeof value[key] === 'string' &&
    value[key].trim().length > 0 &&
    typeof value.quantity === 'number' &&
    Number.isSafeInteger(value.quantity) &&
    value.quantity > 0
  )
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
