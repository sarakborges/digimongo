import type { UseGameTabsSwipeProps } from './UseGameTabsSwipe.Type'

import { useSwipeGesture } from '@/Helpers/Systems/Swipe/Index'

export function useGameTabsSwipe<T extends string>({
  activeTab,
  tabValues,
  onNavigate,
  onBoundarySwipe
}: UseGameTabsSwipeProps<T>) {
  const swipe = useSwipeGesture({
    getNavigationTarget: (direction) =>
      tabValues[tabValues.indexOf(activeTab) + direction] ?? null,
    onNavigate,
    onBoundarySwipe,
    getViewport: (surface) =>
      surface.querySelector<HTMLElement>('.swipe-pages') ?? surface,
    canStart: (event) =>
      !(event.target instanceof Element) ||
      event.target.closest('[data-game-tabs-swipe]') === event.currentTarget
  })

  return {
    navigateTo: (target: T) => {
      const activeIndex = tabValues.indexOf(activeTab)
      const targetIndex = tabValues.indexOf(target)

      if (targetIndex === activeIndex || targetIndex < 0) return

      swipe.navigateTo(target, targetIndex > activeIndex ? 1 : -1)
    },
    navigationTarget: swipe.navigationTarget,
    handlePointerDown: swipe.handlePointerDown,
    handlePointerMove: swipe.handlePointerMove,
    handlePointerUp: swipe.handlePointerUp,
    handlePointerCancel: swipe.handlePointerCancel,
    handleBoundarySwipe: swipe.handleBoundarySwipe,
    handleTransitionEnd: swipe.handleTransitionEnd,
    pageStyle: swipe.pageStyle
  }
}
