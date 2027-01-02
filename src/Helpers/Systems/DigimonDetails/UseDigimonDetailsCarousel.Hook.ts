import type { UseDigimonDetailsCarouselProps } from './UseDigimonDetailsCarousel.Type'

import { useSwipeGesture } from '@/Helpers/Systems/Swipe/Index'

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
