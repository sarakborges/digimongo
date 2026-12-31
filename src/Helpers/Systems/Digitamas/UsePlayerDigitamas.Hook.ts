import { useMemo } from 'react'

import { usePlayerCloudState } from '../PlayerCloud'
import { readPlayerDigitamas } from './DigitamasStorage.Helper'

export function usePlayerDigitamas() {
  const { data: storedDigitamas } = usePlayerCloudState(
    (state) => state.digitamas
  )
  const digitamas = useMemo(
    () => readPlayerDigitamas(storedDigitamas),
    [storedDigitamas]
  )

  return { digitamas }
}
