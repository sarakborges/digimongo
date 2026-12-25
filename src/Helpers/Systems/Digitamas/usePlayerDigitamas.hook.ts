import { useMemo } from 'react'

import { usePlayerCloudState } from '../PlayerCloud'
import { readPlayerDigitamas } from './digitamasStorage.helper'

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
