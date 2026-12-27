import { useEffect, useRef } from 'react'

import type { UseGameMapProps } from './UseGameMapProps.type'

export function useGameMapCallbackRefs({
  onEncounterSelect,
  onPointOfInterestSelect,
  onDungeonSelect
}: Pick<
  UseGameMapProps,
  'onEncounterSelect' | 'onPointOfInterestSelect' | 'onDungeonSelect'
>) {
  const onEncounterSelectRef = useRef(onEncounterSelect)
  const onPointOfInterestSelectRef = useRef(onPointOfInterestSelect)
  const onDungeonSelectRef = useRef(onDungeonSelect)

  useEffect(() => {
    onEncounterSelectRef.current = onEncounterSelect
  }, [onEncounterSelect])

  useEffect(() => {
    onPointOfInterestSelectRef.current = onPointOfInterestSelect
  }, [onPointOfInterestSelect])

  useEffect(() => {
    onDungeonSelectRef.current = onDungeonSelect
  }, [onDungeonSelect])

  return {
    onEncounterSelectRef,
    onPointOfInterestSelectRef,
    onDungeonSelectRef
  }
}
