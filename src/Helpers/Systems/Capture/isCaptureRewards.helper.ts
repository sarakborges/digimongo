import type { CaptureRewards } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'
import { isCaptureCodeReward } from './isCaptureCodeReward.helper'

export function isCaptureRewards(value: unknown): value is CaptureRewards {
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
