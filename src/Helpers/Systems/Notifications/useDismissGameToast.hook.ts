import { useCallback } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import type { GameToast } from '../../../Types'

export function useDismissGameToast(
  setGameToasts: Dispatch<SetStateAction<GameToast[]>>
) {
  return useCallback(
    (toastId: number) => {
      setGameToasts((currentToasts) =>
        currentToasts.filter(({ id }) => id !== toastId)
      )
    },
    [setGameToasts]
  )
}
