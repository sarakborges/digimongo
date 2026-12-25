import type {
  DigimonDetailsScreenSwipeDirection,
  SwipeDirection,
  SwipeInteractionState
} from '../../../Types'

export type DigimonDetailsCarouselState = {
  offsetX: number
  direction: SwipeDirection | null
  status: SwipeInteractionState
}

export type UseDigimonDetailsCarouselProps = {
  canNavigatePrevious: boolean
  canNavigateNext: boolean
  onNavigate: (direction: DigimonDetailsScreenSwipeDirection) => void
}
