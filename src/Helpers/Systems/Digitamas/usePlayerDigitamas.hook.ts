import { useCallback, useEffect, useRef, useState } from 'react'

import type { PlayerDigitama } from '../../../Types'
import { subscribePlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import {
  readPlayerDigitamas,
  writePlayerDigitamas
} from './digitamasStorage.helper'

type UsePlayerDigitamasProps = {
  onDigitamaFound: () => boolean
  onDigitamaHatched: () => boolean
}

export function usePlayerDigitamas({
  onDigitamaFound,
  onDigitamaHatched
}: UsePlayerDigitamasProps) {
  const [digitamas, setDigitamas] = useState(readPlayerDigitamas)
  const digitamasRef = useRef(digitamas)

  useEffect(
    () =>
      subscribePlayerCloudState(() => {
        const nextDigitamas = readPlayerDigitamas()
        digitamasRef.current = nextDigitamas
        setDigitamas(nextDigitamas)
      }),
    []
  )

  const removeDigitamaFromCollection = useCallback((digitamaId: string) => {
    const nextDigitamas = digitamasRef.current.filter(
      ({ id }) => id !== digitamaId
    )

    if (nextDigitamas.length === digitamasRef.current.length) return false

    try {
      const savedDigitamas = writePlayerDigitamas(nextDigitamas)
      digitamasRef.current = savedDigitamas
      setDigitamas(savedDigitamas)
      return true
    } catch {
      return false
    }
  }, [])

  const addDigitama = useCallback(
    (digitama: PlayerDigitama): boolean => {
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
        onDigitamaFound()
        return true
      } catch {
        return false
      }
    },
    [onDigitamaFound]
  )

  const hatchDigitama = useCallback(
    (digitamaId: string): boolean => {
      if (!removeDigitamaFromCollection(digitamaId)) return false

      onDigitamaHatched()
      return true
    },
    [onDigitamaHatched, removeDigitamaFromCollection]
  )

  return {
    digitamas,
    addDigitama,
    removeDigitama: removeDigitamaFromCollection,
    hatchDigitama
  }
}
