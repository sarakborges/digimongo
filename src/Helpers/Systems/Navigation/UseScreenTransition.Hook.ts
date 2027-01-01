import { useCallback, useState } from 'react'

export function useScreenTransition() {
  const [transitionKey, setTransitionKey] = useState(0)

  const triggerTransition = useCallback(() => {
    setTransitionKey((current) => current + 1)
  }, [])

  const completeTransition = useCallback((completedKey: number) => {
    setTransitionKey((current) =>
      current === completedKey ? 0 : current
    )
  }, [])

  return {
    transitionKey,
    triggerTransition,
    completeTransition,
  }
}
