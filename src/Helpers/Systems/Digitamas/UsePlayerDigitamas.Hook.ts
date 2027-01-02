import { useMemo } from 'react'

import { readPlayerDigitamas } from './DigitamasStorage.Helper'

import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'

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
