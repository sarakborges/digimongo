import { useCallback, useEffect } from 'react'
import type { TransitionEvent } from 'react'

const LOADING_COMPLETION_FALLBACK_MS = 600

export function useLoadingScreenCompletion(
  isReady: boolean,
  onFinished: () => void
) {
  const handleTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLElement>) => {
      if (event.propertyName === 'opacity' && isReady) onFinished()
    },
    [isReady, onFinished]
  )

  useEffect(() => {
    if (!isReady) return

    const timeoutId = window.setTimeout(
      onFinished,
      LOADING_COMPLETION_FALLBACK_MS
    )

    return () => window.clearTimeout(timeoutId)
  }, [isReady, onFinished])

  return handleTransitionEnd
}
