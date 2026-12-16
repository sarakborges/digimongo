import { type PointerEvent as ReactPointerEvent, useRef } from 'react'

type PointerStart = {
  x: number
  y: number
  pointerId: number
}

type UseGameTabsSwipeProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  onChange: (tab: T) => void
}

export function useGameTabsSwipe<T extends string>({
  activeTab,
  tabValues,
  onChange
}: UseGameTabsSwipeProps<T>) {
  const pointerStartRef = useRef<PointerStart | null>(null)
  const activeTabRef = useRef(activeTab)
  const tabValuesRef = useRef(tabValues)
  const onChangeRef = useRef(onChange)

  activeTabRef.current = activeTab
  tabValuesRef.current = tabValues
  onChangeRef.current = onChange

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    const target = event.target
    if (!(target instanceof Element)) return

    if (
      target.closest(
        'button, a, input, textarea, select, [role="button"], [role="dialog"], .modal'
      ) ||
      target.closest('[data-game-tabs-swipe]') !== event.currentTarget
    ) {
      return
    }

    pointerStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const start = pointerStartRef.current
    pointerStartRef.current = null
    if (!start || start.pointerId !== event.pointerId) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    const isHorizontalSwipe =
      Math.abs(deltaX) >= 70 && Math.abs(deltaX) >= Math.abs(deltaY) * 1.25

    if (!isHorizontalSwipe) return

    const values = tabValuesRef.current
    const activeIndex = values.indexOf(activeTabRef.current)
    if (activeIndex === -1) return

    const nextIndex = activeIndex + (deltaX < 0 ? 1 : -1)
    const nextTab = values[nextIndex]
    if (nextTab === undefined) return

    onChangeRef.current(nextTab)
  }

  const handlePointerCancel = (event: ReactPointerEvent<HTMLElement>) => {
    if (pointerStartRef.current?.pointerId === event.pointerId) {
      pointerStartRef.current = null
    }
  }

  return {
    handlePointerDown,
    handlePointerUp,
    handlePointerCancel
  }
}
