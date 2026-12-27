import { useCallback } from 'react'
import type {
  Dispatch,
  MutableRefObject,
  SetStateAction
} from 'react'

import type { GameToast } from '../../../Types'

export function useEnqueueGameToast(
  gameToastIdRef: MutableRefObject<number>,
  setGameToasts: Dispatch<SetStateAction<GameToast[]>>
) {
  return useCallback(
    (message: string) => {
      gameToastIdRef.current += 1
      const id = gameToastIdRef.current

      setGameToasts((currentToasts) => [...currentToasts, { id, message }])
    },
    [gameToastIdRef, setGameToasts]
  )
}
