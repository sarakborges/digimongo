import type { PlayerDigitama } from '../../../Types'
import {
  getPlayerCloudState,
  updatePlayerCloudSection
} from '../PlayerCloud/playerCloudStore.helper'

import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'

function isPlayerDigitama(value: unknown): value is PlayerDigitama {
  if (!value || typeof value !== 'object') {
    return false
  }

  const digitama = value as Partial<PlayerDigitama>

  return (
    typeof digitama.id === 'string' &&
    digitama.id.trim().length > 0 &&
    Number.isSafeInteger(digitama.foundAt) &&
    (digitama.foundAt ?? 0) > 0
  )
}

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

