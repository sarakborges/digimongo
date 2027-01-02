import { useCallback } from 'react'

import type { InteractionSelectionSetter } from './GameWorldInteractions.Type'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

export function useWorldInteractionExit<Value>(
  setSelected: InteractionSelectionSetter<Value>
) {
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )

  return useCallback(() => {
    setSelected(null)
    triggerTransition()
  }, [setSelected, triggerTransition])
}
