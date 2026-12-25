import type { DigimonDetailsScreenSwipeDirection } from '../../../Types'

export type UseDigimonDetailsCarouselProps = {
  canNavigatePrevious: boolean
  canNavigateNext: boolean
  onNavigate: (direction: DigimonDetailsScreenSwipeDirection) => void
}
