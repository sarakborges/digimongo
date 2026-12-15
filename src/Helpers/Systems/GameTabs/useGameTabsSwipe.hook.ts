import { type RefObject, useEffect, useRef } from 'react'

type PointerStart = {
  pointerId: number
  x: number
  y: number
  target: Element
}

type SuppressedClick = {
  target: Element
  surface: HTMLElement
  expiresAt: number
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
  const suppressedClick = useRef<SuppressedClick | null>(null)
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
        (event.pointerType === 'mouse' && event.button !== 0)
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      if (
        target.closest(
          'input, textarea, select, a, [contenteditable="true"], [role="dialog"]'
        ) ||
        target.closest('[data-game-tabs-swipe]') !== surface
      ) {
        return
      }

      pointerStart.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        target
      }
    }

    const handlePointerUp = (event: PointerEvent) => {
      const start = pointerStart.current
      pointerStart.current = null

      if (!start || start.pointerId !== event.pointerId) return

      const deltaX = event.clientX - start.x
      const deltaY = event.clientY - start.y

      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) {
        return
      }

      const values = tabValuesRef.current
      const activeIndex = values.indexOf(activeTabRef.current)
      const nextIndex = Math.max(
        0,
        Math.min(values.length - 1, activeIndex + (deltaX < 0 ? 1 : -1))
      )
      const nextTab = values[nextIndex]

      if (nextTab === undefined || nextIndex === activeIndex) return

      event.preventDefault()
      suppressedClick.current = {
        target: start.target,
        surface,
        expiresAt: Date.now() + 500
      }
      onChangeRef.current(nextTab)
    }

    const handlePointerCancel = (event: PointerEvent) => {
      if (pointerStart.current?.pointerId === event.pointerId) {
        pointerStart.current = null
      }
    }

    const handleClick = (event: MouseEvent) => {
      const pendingClick = suppressedClick.current

      if (!pendingClick) return

      if (Date.now() > pendingClick.expiresAt) {
        suppressedClick.current = null
        return
      }

      const target = event.target
      if (
        target instanceof Element &&
        target.closest('[data-game-tabs-swipe]') === pendingClick.surface &&
        (event.composedPath().includes(pendingClick.target) ||
          pendingClick.target.contains(target) ||
          target.contains(pendingClick.target))
      ) {
        event.preventDefault()
        event.stopPropagation()
        suppressedClick.current = null
      }
    }

    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('pointerup', handlePointerUp, true)
    document.addEventListener('pointercancel', handlePointerCancel, true)
    document.addEventListener('click', handleClick, true)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('pointerup', handlePointerUp, true)
      document.removeEventListener('pointercancel', handlePointerCancel, true)
      document.removeEventListener('click', handleClick, true)
      pointerStart.current = null
      suppressedClick.current = null
    }
  }, [elementRef])
}
