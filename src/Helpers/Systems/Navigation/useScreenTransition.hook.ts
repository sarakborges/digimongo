import { useCallback, useState } from 'react'

export function useScreenTransition() {
  const [transitionKey, setTransitionKey] = useState(0)

  const triggerTransition = useCallback(() => {
    setTransitionKey((current) => current + 1)
  }, [])

  const completeTransition = useCallback((key: number) => {
    setTransitionKey((current) => (current === key ? 0 : current))
  }, [])

  return {
    transitionKey,
    triggerTransition,
    completeTransition
  }
}
