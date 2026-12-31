import { useEffect, useRef } from 'react'

import type { DigimonEncounter } from '../../../Types'
import { useGameMap, usePlayerMapPosition, useSpawnTokenMap } from '../Map'
import { usePlayerMovement } from '../Player/Index'
import { usePlayerProfile } from '../Profile'
import { useSpawnTokens } from '../Spawns/Index'
import { useWorldRealtime } from '../WorldRealtime'
import type { JoystickInput } from './JoystickInput.type'
import type { UseGameWorldProps } from './UseGameWorldProps.type'
import { useCanInteractWithWorld } from './useCanInteractWithWorld.hook'
import { useJoystickInputHandler } from './useJoystickInputHandler.hook'
import { usePointOfInterestCooldowns } from './usePointOfInterestCooldowns.hook'
import { useWorldSnapshotHandler } from './useWorldSnapshotHandler.hook'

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
