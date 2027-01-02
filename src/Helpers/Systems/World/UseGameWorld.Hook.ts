import { useEffect, useRef } from 'react'

import type { JoystickInput } from './JoystickInput.Type'
import { useCanInteractWithWorld } from './UseCanInteractWithWorld.Hook'
import type { UseGameWorldProps } from './UseGameWorldProps.Type'
import { useJoystickInputHandler } from './UseJoystickInputHandler.Hook'
import { usePointOfInterestCooldowns } from './UsePointOfInterestCooldowns.Hook'
import { useSelectWorldEncounter } from './UseSelectWorldEncounter.Hook'
import { useWorldSnapshotHandler } from './UseWorldSnapshotHandler.Hook'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import type { DigimonEncounter } from '@/Types/Index'

import {
  useGameMap,
  usePlayerMapPosition,
  useSpawnTokenMap
} from '@/Helpers/Systems/Map/Index'
import { usePlayerMovement } from '@/Helpers/Systems/Player/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'
import { useSpawnTokens } from '@/Helpers/Systems/Spawns/Index'
import { useWorldRealtime } from '@/Helpers/Systems/WorldRealtime/Index'

export function useGameWorld({
  location,
  initialWorldSnapshot
}: UseGameWorldProps) {
  const tokensRef = useRef<DigimonEncounter[]>([])
  const joystickInputRef = useRef<JoystickInput>({ x: 0, y: 0 })
  const canInteractWithWorld = useCanInteractWithWorld(joystickInputRef)
  const { profile } = usePlayerProfile()
  const onTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
  const setSelectedEncounter = useWorldInteractionStore(
    (state) => state.setSelectedEncounter
  )
  const setSelectedPointOfInterest = useWorldInteractionStore(
    (state) => state.setSelectedPointOfInterest
  )
  const setSelectedDungeon = useWorldInteractionStore(
    (state) => state.setSelectedDungeon
  )
  const handleEncounterSelect = useSelectWorldEncounter(
    setSelectedEncounter,
    onTransition
  )

  const { position, setPosition, positionRef, error, retryLocation } = location

  const {
    mapContainerRef,
    mapRef,
    mapReady,
    pointsOfInterestReady,
    applyWorldSnapshot
  } = useGameMap({
    initialPosition: position,
    positionRef,
    tokensRef,
    canInteractWithWorld,
    onEncounterSelect: handleEncounterSelect,
    onPointOfInterestSelect: setSelectedPointOfInterest,
    onDungeonSelect: setSelectedDungeon
  })

  const pointOfInterestCooldowns = profile?.pointOfInterestCooldowns ?? {}

  usePointOfInterestCooldowns({
    mapRef,
    mapReady,
    cooldowns: pointOfInterestCooldowns
  })

  const { nearbyTokens, removeEncounter, syncSpawnInstances } = useSpawnTokens({
    position
  })
  const handleWorldSnapshot = useWorldSnapshotHandler(
    applyWorldSnapshot,
    syncSpawnInstances
  )

  useEffect(() => {
    if (initialWorldSnapshot) {
      handleWorldSnapshot(initialWorldSnapshot)
    }
  }, [handleWorldSnapshot, initialWorldSnapshot])

  useWorldRealtime({
    enabled: profile !== null,
    position,
    onWorldSnapshot: handleWorldSnapshot
  })

  useSpawnTokenMap({ tokens: nearbyTokens, mapRef, mapReady, tokensRef })

  usePlayerMovement({
    mapRef,
    mapReady,
    positionRef,
    setPosition,
    joystickInputRef
  })
  usePlayerMapPosition({ positionRef, mapRef, mapReady })

  const handleJoystickInput = useJoystickInputHandler(joystickInputRef)

  return {
    mapContainerRef,
    mapReady,
    pointsOfInterestReady,
    position,
    error,
    retryLocation,
    removeEncounter,
    handleJoystickInput
  }
}
