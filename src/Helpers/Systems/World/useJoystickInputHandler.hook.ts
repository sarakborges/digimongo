import { useCallback } from 'react'
import type { MutableRefObject } from 'react'

import type { JoystickInput } from './JoystickInput.type'

export function useJoystickInputHandler(
  joystickInputRef: MutableRefObject<JoystickInput>
) {
  return useCallback(
    (input: JoystickInput) => {
      joystickInputRef.current = input
    },
    [joystickInputRef]
  )
}
