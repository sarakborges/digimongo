import { useMemo } from 'react'

import { usePlayerCloudState } from '../PlayerCloud'
import { readPlayerDigitamas } from './digitamasStorage.helper'

export function usePlayerDigitamas() {
  const { data: cloudState } = usePlayerCloudState()
  const digitamas = useMemo(
    () => readPlayerDigitamas(cloudState),
    [cloudState]
  )

  return { digitamas }
}
