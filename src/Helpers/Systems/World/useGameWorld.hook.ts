import { useCallback, useEffect, useRef, useState } from 'react'

import type {
  DigimonEncounter,
  PlayerProfile,
  PointOfInterest,
  WorldSnapshot
} from '../../../Types'
import { useGameMap, usePlayerMapPosition, useSpawnTokenMap } from '../Map'
import { usePlayerMovement } from '../Player'
import type { usePlayerLocation } from '../Player'
import { useSpawnTokens } from '../Spawns'
import { useWorldRealtime } from '../WorldRealtime'

import { ACCESS_POINT_MAX_GAMEPLAY_SPEED_METERS_PER_SECOND } from '../../../Constants/AccessPoints.constants'
import { PLAYER_MOVE_SPEED_METERS_PER_SECOND } from '../../../Constants/Game.constants'

type JoystickInput = {
  x: number
  y: number
}

type UseGameWorldProps = {
  profile: PlayerProfile | null
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}

export function useGameWorld({
  profile,
  location,
  initialWorldSnapshot,
  onEncounterSelect,
  onPointOfInterestSelect,
  onDungeonSelect
}: UseGameWorldProps) {
  const tokensRef = useRef<DigimonEncounter[]>([])
  const joystickInputRef = useRef<JoystickInput>({ x: 0, y: 0 })
  const [pointOfInterestCooldownRefresh, setPointOfInterestCooldownRefresh] =
    useState(0)

  const canInteractWithWorld = useCallback(() => {
    const { x, y } = joystickInputRef.current
    const speed = Math.hypot(x, y) * PLAYER_MOVE_SPEED_METERS_PER_SECOND

    return speed <= ACCESS_POINT_MAX_GAMEPLAY_SPEED_METERS_PER_SECOND
  }, [])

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

  useEffect(() => {
    const map = mapRef.current

    if (!mapReady || !map) {
      return
    }

    let expirationTimeout: number | undefined

    const applyCooldowns = () => {
      const now = Date.now()
      let nextCooldownExpiration = Number.POSITIVE_INFINITY

      Object.entries(pointOfInterestCooldowns).forEach(
        ([pointId, cooldownUntil]) => {
          const isAvailable = cooldownUntil <= now

          map.setFeatureState(
            { source: 'pois', id: pointId },
            { available: isAvailable }
          )

          if (!isAvailable) {
            nextCooldownExpiration = Math.min(
              nextCooldownExpiration,
              cooldownUntil
            )
          }
        }
      )

      if (expirationTimeout !== undefined) {
        window.clearTimeout(expirationTimeout)
      }

      if (Number.isFinite(nextCooldownExpiration)) {
        expirationTimeout = window.setTimeout(
          () => {
            setPointOfInterestCooldownRefresh((current) => current + 1)
          },
          Math.max(nextCooldownExpiration - Date.now() + 25, 0)
        )
      } else {
        expirationTimeout = undefined
      }
    }

    const handleSourceData = (event: { sourceId?: string }) => {
      if (event.sourceId === 'pois' && map.isSourceLoaded('pois')) {
        applyCooldowns()
      }
    }

    map.on('sourcedata', handleSourceData)

    if (map.isSourceLoaded('pois')) {
      applyCooldowns()
    }

    return () => {
      map.off('sourcedata', handleSourceData)
      if (expirationTimeout !== undefined) {
        window.clearTimeout(expirationTimeout)
      }
    }
  }, [
    mapReady,
    mapRef,
    pointOfInterestCooldowns,
    pointOfInterestCooldownRefresh
  ])

  const { nearbyTokens, removeEncounter, syncSpawnInstances } = useSpawnTokens({
    position
  })

  const handleWorldSnapshot = useCallback(
    (snapshot: WorldSnapshot) => {
      applyWorldSnapshot(snapshot)
      syncSpawnInstances(snapshot.spawns)
    },
    [applyWorldSnapshot, syncSpawnInstances]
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

  const handleJoystickInput = useCallback((input: JoystickInput) => {
    joystickInputRef.current = input
  }, [])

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
