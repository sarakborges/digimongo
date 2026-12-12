import { useEffect, useState } from 'react'

import { subscribePlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import { readPlayerDigitamas } from './digitamasStorage.helper'

export function usePlayerDigitamas() {
  const [digitamas, setDigitamas] = useState(readPlayerDigitamas)

  useEffect(
    () =>
      subscribePlayerCloudState(() => {
        setDigitamas(readPlayerDigitamas())
      }),
    []
  )

  return { digitamas }
}
