import { useEffect, useRef } from 'react'

import type { JoystickInput } from './JoystickInput.Type'
import { useCanInteractWithWorld } from './UseCanInteractWithWorld.Hook'
import type { UseGameWorldProps } from './UseGameWorldProps.Type'
import { useJoystickInputHandler } from './UseJoystickInputHandler.Hook'
import { usePointOfInterestCooldowns } from './UsePointOfInterestCooldowns.Hook'
import { useWorldSnapshotHandler } from './UseWorldSnapshotHandler.Hook'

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
  initialWorldSnapshot,
  onEncounterSelect,
  onPointOfInterestSelect,
  onDungeonSelect
}: UseGameWorldProps) {
  const tokensRef = useRef<DigimonEncounter[]>([])
  const joystickInputRef = useRef<JoystickInput>({ x: 0, y: 0 })
  const canInteractWithWorld = useCanInteractWithWorld(joystickInputRef)
  const { profile } = usePlayerProfile()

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
    onEncounterSelect,
    onPointOfInterestSelect,
    onDungeonSelect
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
