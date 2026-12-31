import { useSwipeGesture } from '../Swipe'
import type { UseDigimonDetailsCarouselProps } from './UseDigimonDetailsCarousel.type'

export function useDigimonDetailsCarousel({
  canNavigatePrevious,
  canNavigateNext,
  onNavigate
}: UseDigimonDetailsCarouselProps) {
  return useSwipeGesture({
    getNavigationTarget: (direction) => {
      const canNavigate =
        direction === 1 ? canNavigateNext : canNavigatePrevious
      return canNavigate ? direction : null
    },
    onNavigate
  })
}
