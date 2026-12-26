import { useCallback } from 'react'

import type { InteractionSelectionSetter } from './GameWorldInteractions.type'

export function useCloseWorldInteractionSelection<Value>(
  setSelected: InteractionSelectionSetter<Value>,
  onTransition: () => void
) {
  return useCallback(() => {
    setSelected(null)
    onTransition()
  }, [onTransition, setSelected])
}
