import { useSwipeGesture } from '../Swipe'
import type { UseGameTabsSwipeProps } from './useGameTabsSwipe.type'

export function useGameTabsSwipe<T extends string>({
  activeTab,
  tabValues,
  onNavigate,
  onBoundarySwipe
}: UseGameTabsSwipeProps<T>) {
  return useSwipeGesture({
    getNavigationTarget: (direction) =>
      tabValues[tabValues.indexOf(activeTab) + direction] ?? null,
    onNavigate,
    onBoundarySwipe,
    getViewport: (surface) =>
      surface.querySelector<HTMLElement>('.game-tabs-swipe-pages') ?? surface,
    canStart: (event) =>
      !(event.target instanceof Element) ||
      event.target.closest('[data-game-tabs-swipe]') === event.currentTarget
  })
}
