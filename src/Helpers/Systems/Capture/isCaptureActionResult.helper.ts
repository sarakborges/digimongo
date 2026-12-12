import type { CaptureRewards } from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import { isCapturedDigimon } from '../Collection/isCapturedDigimon.helper'

export type CaptureActionResult = {
  digimon: StoredCapturedDigimon
  rewards: CaptureRewards
  replayed: boolean
  state: Record<string, unknown>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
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
    ) && typeof value.patternDiscovered === 'boolean'
  )
}

export function isCaptureActionResult(
  value: unknown
): value is CaptureActionResult {
  return (
    isRecord(value) &&
    isRecord(value.state) &&
    isCapturedDigimon(value.digimon) &&
    isCaptureRewards(value.rewards) &&
    typeof value.replayed === 'boolean'
  )
}
