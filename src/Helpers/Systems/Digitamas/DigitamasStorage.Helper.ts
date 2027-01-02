import type { PlayerDigitama } from '@/Types/Index'

import { PLAYER_DIGITAMAS_STORAGE_KEY } from '@/Constants/Digitama.Constants'

import { isPlayerDigitama } from '@/Helpers/Systems/PlayerCloud/IsPlayerDigitama.Helper'
import { getPlayerCloudState } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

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
