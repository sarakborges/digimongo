export const CLICK_INTERVAL_MS = 400
export const ECHOING_MINIMUM_OPACITY = 0.5
export const DIAGONAL_COMPONENT = Math.SQRT1_2

export const MIXED_DIRECTIONS = [
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: -1 },
  { x: 0, y: 1 },
  { x: -DIAGONAL_COMPONENT, y: -DIAGONAL_COMPONENT },
  { x: DIAGONAL_COMPONENT, y: -DIAGONAL_COMPONENT },
  { x: -DIAGONAL_COMPONENT, y: DIAGONAL_COMPONENT },
  { x: DIAGONAL_COMPONENT, y: DIAGONAL_COMPONENT }
]
