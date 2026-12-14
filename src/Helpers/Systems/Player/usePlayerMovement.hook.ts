import {
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
  useEffect
} from 'react'

import type { Coordinates } from '../../../Types'
import { offsetCoordinates } from '../../Geo'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { PLAYER_MOVE_SPEED_METERS_PER_SECOND } from '../../../Constants/Game.constants'

type UsePlayerMovementProps = {
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
  positionRef: MutableRefObject<Coordinates | null>
  setPosition: Dispatch<SetStateAction<Coordinates | null>>
  joystickInputRef: MutableRefObject<{ x: number; y: number }>
}

export function usePlayerMovement({
  mapRef,
  mapReady,
  positionRef,
  setPosition,
  joystickInputRef
}: UsePlayerMovementProps) {
  useEffect(() => {
    const map = mapRef.current

    if (!map || !mapReady) return

    let animationFrame = 0
    let previousFrameTime = 0
    let stateSyncElapsed = 0
    let wasMoving = false

    const movePlayer = (timestamp: number) => {
      if (previousFrameTime === 0) previousFrameTime = timestamp
      const deltaSeconds = Math.min(
        (timestamp - previousFrameTime) / 1000,
        0.05
      )
      previousFrameTime = timestamp

      const input = joystickInputRef.current

      if (Math.abs(input.x) > 0.01 || Math.abs(input.y) > 0.01) {
        wasMoving = true
        const currentPosition = positionRef.current

        if (currentPosition) {
          const bearingRadians = (-map.getBearing() * Math.PI) / 180
          const screenRight = input.x
          const screenUp = -input.y
          const east =
            screenRight * Math.cos(bearingRadians) -
            screenUp * Math.sin(bearingRadians)
          const north =
            screenRight * Math.sin(bearingRadians) +
            screenUp * Math.cos(bearingRadians)
          const movementDistance =
            PLAYER_MOVE_SPEED_METERS_PER_SECOND * deltaSeconds
          const nextPosition = offsetCoordinates(
            currentPosition,
            east * movementDistance,
            north * movementDistance
          )

          positionRef.current = nextPosition
          map.jumpTo({
            center: [nextPosition.longitude, nextPosition.latitude]
          })

          stateSyncElapsed += deltaSeconds

          if (stateSyncElapsed >= 0.25) {
            setPosition(nextPosition)
            stateSyncElapsed = 0
          }
        }
      } else {
        if (wasMoving && positionRef.current) {
          setPosition(positionRef.current)
        }

        wasMoving = false
        stateSyncElapsed = 0
      }

      animationFrame = requestAnimationFrame(movePlayer)
    }

    animationFrame = requestAnimationFrame(movePlayer)

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [mapReady])
}
