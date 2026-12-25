import type { PlayerDigitama } from '../../../Types'
import { isPlayerDigitama } from '../PlayerCloud/isPlayerDigitama.helper'
import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'

import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'

export function readPlayerDigitamas(
  digitamas = getPlayerCloudState()?.digitamas
): PlayerDigitama[] {
  if (digitamas !== undefined) return digitamas
  if (typeof window === 'undefined') return []

  try {
    const storedDigitamas = window.localStorage.getItem(
      PLAYER_DIGITAMAS_STORAGE_KEY
    )
    if (!storedDigitamas) return []

    const parsedDigitamas: unknown = JSON.parse(storedDigitamas)

    return Array.isArray(parsedDigitamas)
      ? parsedDigitamas.filter(isPlayerDigitama)
      : []
  } catch {
    return []
  }
}
