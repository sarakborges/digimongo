import type { DigimonDecomposeActionResult } from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

export function getDigimonDecomposeRewardToastMessages(
  result: DigimonDecomposeActionResult
): string[] {
  const quantity = result.rewards.speciesCode
  if (quantity <= 0) return []

  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const speciesName =
    DIGIMON_SPECIES[result.speciesId]?.name ?? result.speciesId

  return [
    getTexts('GAME_CAPTURE_REWARD_SPECIES_CODE', {
      '{{COUNT}}': numberFormatter.format(quantity),
      '{{NAME}}': speciesName
    })
  ]
}
