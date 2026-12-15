import { type RefObject, useEffect, useRef } from 'react'

type PointerStart = {
  pointerId: number
  x: number
  y: number
}

type UseGameTabsSwipeProps<T extends string> = {
  activeTab: T
  tabValues: T[]
  onChange: (tab: T) => void
  elementRef: RefObject<HTMLElement | null>
}

export function useGameTabsSwipe<T extends string>({
  activeTab,
  tabValues,
  onChange,
  elementRef
}: UseGameTabsSwipeProps<T>) {
  const pointerStart = useRef<PointerStart | null>(null)
  const activeTabRef = useRef(activeTab)
  const tabValuesRef = useRef(tabValues)
  const onChangeRef = useRef(onChange)

  activeTabRef.current = activeTab
  tabValuesRef.current = tabValues
  onChangeRef.current = onChange

  useEffect(() => {
    const surface = elementRef.current?.closest<HTMLElement>(
      '[data-game-tabs-swipe]'
    )

    if (!surface || tabValuesRef.current.length < 2) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        !event.isPrimary ||
        (event.pointerType !== 'touch' && event.pointerType !== 'pen')
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const control = target.closest(
        'button, input, textarea, select, a, [contenteditable="true"]'
      )
      if (
        (control && !control.matches('[role="tab"]')) ||
        target.closest('[data-game-tabs-swipe]') !== surface
      ) {
        return
      }

      pointerStart.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY
      }
    }

    const handlePointerUp = (event: PointerEvent) => {
      const start = pointerStart.current
      pointerStart.current = null

      if (!start || start.pointerId !== event.pointerId) return

      const deltaX = event.clientX - start.x
      const deltaY = event.clientY - start.y

      if (
        Math.abs(deltaX) < 56 ||
        Math.abs(deltaX) <= Math.abs(deltaY) * 1.2
      ) {
        return
      }

      const values = tabValuesRef.current
      const activeIndex = values.indexOf(activeTabRef.current)
      const nextIndex = Math.max(
        0,
        Math.min(values.length - 1, activeIndex + (deltaX < 0 ? 1 : -1))
      )
      const nextTab = values[nextIndex]

      if (nextTab !== undefined && nextIndex !== activeIndex) {
        onChangeRef.current(nextTab)
      }
    }

    const handlePointerCancel = (event: PointerEvent) => {
      if (pointerStart.current?.pointerId === event.pointerId) {
        pointerStart.current = null
      }
    }

    surface.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerCancel)

    return () => {
      surface.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerCancel)
      pointerStart.current = null
    }
  }, [elementRef])
}
