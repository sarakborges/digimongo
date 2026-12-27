import { useCallback } from 'react'
import type { Dispatch, SetStateAction } from 'react'

export function useDismissLevelUp(
  setLevelUpLevel: Dispatch<SetStateAction<number | null>>
) {
  return useCallback(() => setLevelUpLevel(null), [setLevelUpLevel])
}
