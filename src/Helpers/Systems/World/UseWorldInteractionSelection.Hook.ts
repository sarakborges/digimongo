import { useCallback } from 'react'

import type { InteractionSelectionSetter } from './GameWorldInteractions.Type'

export function useWorldInteractionSelection<Value>(
  setSelected: InteractionSelectionSetter<Value>
) {
  return useCallback((value: Value) => setSelected(value), [setSelected])
}
