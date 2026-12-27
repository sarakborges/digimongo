import {
  type FC,
  type PointerEvent as ReactPointerEvent,
  useRef,
  useState
} from 'react'

import type { JoystickProps } from '@/Components/Main/Game/Joystick/Joystick.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/Joystick/Joystick.style.css'

const JOYSTICK_MAX_OFFSET = 17

export const Joystick: FC<JoystickProps> = ({ onInputChange }) => {
  const pointerIdRef = useRef<number | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  function updateJoystick(event: ReactPointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const deltaX = event.clientX - (bounds.left + bounds.width / 2)
    const deltaY = event.clientY - (bounds.top + bounds.height / 2)
    const distance = Math.hypot(deltaX, deltaY)
    const scale =
      distance > JOYSTICK_MAX_OFFSET ? JOYSTICK_MAX_OFFSET / distance : 1
    const x = deltaX * scale
    const y = deltaY * scale

    if (Math.hypot(x, y) < 4) {
      onInputChange({ x: 0, y: 0 })
      setOffset({ x: 0, y: 0 })
      return
    }

    onInputChange({
      x: x / JOYSTICK_MAX_OFFSET,
      y: y / JOYSTICK_MAX_OFFSET
    })
    setOffset({ x, y })
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.preventDefault()
    pointerIdRef.current = event.pointerId
    event.currentTarget.setPointerCapture(event.pointerId)
    setActive(true)
    updateJoystick(event)
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) return
    updateJoystick(event)
  }

  function releasePointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) return
    pointerIdRef.current = null
    onInputChange({ x: 0, y: 0 })
    setOffset({ x: 0, y: 0 })
    setActive(false)
  }

  return (
    <div
      className="joystick"
      data-state={active ? 'active' : 'idle'}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={releasePointer}
      onPointerCancel={releasePointer}
      onLostPointerCapture={releasePointer}
      role="group"
      aria-label={getTexts('GAME_MOVEMENT_JOYSTICK_LABEL')}
    >
      <span
        className="joystick-stick"
        style={{
          transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`
        }}
        aria-hidden="true"
      />
    </div>
  )
}
