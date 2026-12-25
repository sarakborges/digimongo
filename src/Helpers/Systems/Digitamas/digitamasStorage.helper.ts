import type { PlayerDigitama } from '../../../Types'
import { isPlayerDigitama } from '../PlayerCloud/isPlayerDigitama.helper'
import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'

import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'

export function readPlayerDigitamas(
  digitamas = getPlayerCloudState()?.digitamas
): PlayerDigitama[] {
  if (digitamas === undefined && typeof window === 'undefined') {
    return []
  }

  try {
    const storedDigitamas =
      digitamas === undefined
        ? window.localStorage.getItem(PLAYER_DIGITAMAS_STORAGE_KEY)
        : null

    if (digitamas === undefined && !storedDigitamas) {
      return []
    }

    const parsedDigitamas: unknown =
      digitamas === undefined
        ? JSON.parse(storedDigitamas as string)
        : digitamas

    return Array.isArray(parsedDigitamas)
      ? parsedDigitamas.filter(isPlayerDigitama)
      : []
  } catch {
    return []
  }
}
