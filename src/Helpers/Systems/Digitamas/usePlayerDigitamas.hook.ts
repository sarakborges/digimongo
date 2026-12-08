import { useCallback, useRef, useState } from 'react'

import type { PlayerDigitama } from '../../../Types'
import {
  readPlayerDigitamas,
  writePlayerDigitamas
} from './digitamasStorage.helper'

export function usePlayerDigitamas() {
  const [digitamas, setDigitamas] = useState(readPlayerDigitamas)
  const digitamasRef = useRef(digitamas)

  const addDigitama = useCallback((digitama: PlayerDigitama): boolean => {
    if (digitamasRef.current.some(({ id }) => id === digitama.id)) {
      return false
    }

    try {
      const nextDigitamas = writePlayerDigitamas([
        ...digitamasRef.current,
        digitama
      ])

      digitamasRef.current = nextDigitamas
      setDigitamas(nextDigitamas)

      return true
    } catch {
      return false
    }
  }, [])

  const removeDigitama = useCallback((digitamaId: string): boolean => {
    const nextDigitamas = digitamasRef.current.filter(
      ({ id }) => id !== digitamaId
    )

    if (nextDigitamas.length === digitamasRef.current.length) {
      return false
    }

    try {
      const savedDigitamas = writePlayerDigitamas(nextDigitamas)
      digitamasRef.current = savedDigitamas
      setDigitamas(savedDigitamas)

      return true
    } catch {
      return false
    }
  }, [])

  return { digitamas, addDigitama, removeDigitama }
}
