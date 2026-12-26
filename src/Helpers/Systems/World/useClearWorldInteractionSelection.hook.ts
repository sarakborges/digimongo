import { useCallback } from 'react'

import type { InteractionSelectionSetter } from './GameWorldInteractions.type'

export function useClearWorldInteractionSelection<Value>(
  setSelected: InteractionSelectionSetter<Value>
) {
  return useCallback(() => setSelected(null), [setSelected])
}
