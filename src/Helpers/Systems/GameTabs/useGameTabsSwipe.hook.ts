import { useSwipeGesture } from '../Swipe'
import type { UseGameTabsSwipeProps } from './useGameTabsSwipe.type'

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
      const steps = Math.abs(targetIndex - activeIndex)

      if (steps === 0) return

      swipe.navigateTo(target, targetIndex > activeIndex ? 1 : -1, steps)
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
