import type { PlayerDigitama } from '../../../Types'
import {
  PLAYER_DIGITAMAS_STORAGE_KEY
} from '../../../Constants/Digitama.constants'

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
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedDigitamas = window.localStorage.getItem(
      PLAYER_DIGITAMAS_STORAGE_KEY
    )

    if (!storedDigitamas) {
      return []
    }

    const parsedDigitamas: unknown = JSON.parse(storedDigitamas)

    return Array.isArray(parsedDigitamas)
      ? parsedDigitamas.filter(isPlayerDigitama)
      : []
  } catch {
    return []
  }
}

export function writePlayerDigitamas(
  digitamas: PlayerDigitama[]
): PlayerDigitama[] {
  if (typeof window === 'undefined') {
    throw new Error('Local storage is not available.')
  }

  const normalizedDigitamas = digitamas.map((digitama) => {
    if (!isPlayerDigitama(digitama)) {
      throw new Error('Digitamas must contain an id and a valid found date.')
    }

    return {
      id: digitama.id.trim(),
      foundAt: digitama.foundAt
    }
  })

  if (
    new Set(normalizedDigitamas.map(({ id }) => id)).size !==
    normalizedDigitamas.length
  ) {
    throw new Error('Digitama ids must be unique.')
  }

  window.localStorage.setItem(
    PLAYER_DIGITAMAS_STORAGE_KEY,
    JSON.stringify(normalizedDigitamas)
  )

  return normalizedDigitamas
}
