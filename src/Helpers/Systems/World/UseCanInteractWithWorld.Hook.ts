import { useCallback } from 'react'
import type { MutableRefObject } from 'react'

import type { JoystickInput } from './JoystickInput.Type'

import { ACCESS_POINT_MAX_GAMEPLAY_SPEED_METERS_PER_SECOND } from '@/Constants/AccessPoints.Constants'
import { PLAYER_MOVE_SPEED_METERS_PER_SECOND } from '@/Constants/Game.Constants'

export function useCanInteractWithWorld(
  joystickInputRef: MutableRefObject<JoystickInput>
) {
  return useCallback(() => {
    const { x, y } = joystickInputRef.current
    const speed = Math.hypot(x, y) * PLAYER_MOVE_SPEED_METERS_PER_SECOND

    return speed <= ACCESS_POINT_MAX_GAMEPLAY_SPEED_METERS_PER_SECOND
  }, [joystickInputRef])
}
