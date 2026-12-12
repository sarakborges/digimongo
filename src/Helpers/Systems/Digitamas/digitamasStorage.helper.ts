import type { PlayerDigitama } from '../../../Types'

import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'

import { isPlayerDigitama } from '../PlayerCloud/isPlayerDigitama.helper'
import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'

export function readPlayerDigitamas(): PlayerDigitama[] {
  const cloudState = getPlayerCloudState()

  if (!cloudState && typeof window === 'undefined') {
    return []
  }

  try {
    const storedDigitamas = cloudState
      ? null
      : window.localStorage.getItem(PLAYER_DIGITAMAS_STORAGE_KEY)

    if (!cloudState && !storedDigitamas) {
      return []
    }

    const parsedDigitamas: unknown = cloudState
      ? cloudState.digitamas
      : JSON.parse(storedDigitamas as string)

    return Array.isArray(parsedDigitamas)
      ? parsedDigitamas.filter(isPlayerDigitama)
      : []
  } catch {
    return []
  }
}
