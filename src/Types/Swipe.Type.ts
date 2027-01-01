export type SwipeDirection = -1 | 1

export type SwipeInteractionState = 'dragging' | 'settling'

export type SwipeDragStart = {
  x: number
  y: number
  width: number
  pointerId: number
}
