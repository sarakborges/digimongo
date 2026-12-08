import type { Map as MapLibreMap } from 'maplibre-gl'

type PointerStart = {
  id: number
  x: number
  y: number
  lastX: number
}

type MapBearingRotation = {
  isClickSuppressed: () => boolean
  consumeClickSuppression: () => boolean
  cleanup: () => void
}

export function attachMapBearingRotation(
  map: MapLibreMap
): MapBearingRotation {
  const canvas = map.getCanvas()
  canvas.style.touchAction = 'none'

  let pointerStart: PointerStart | null = null
  let isDragging = false
  let suppressNextTokenClick = false
  let clickSuppressionTimeout: number | null = null

  const handlePointerDown = (event: PointerEvent) => {
    if (
      !event.isPrimary ||
      (event.pointerType === 'mouse' && event.button !== 0)
    ) {
      return
    }

    pointerStart = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX
    }
    isDragging = false
    canvas.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) {
      return
    }

    const deltaX = event.clientX - pointerStart.lastX
    const totalX = event.clientX - pointerStart.x
    const totalY = event.clientY - pointerStart.y

    if (!isDragging) {
      if (Math.hypot(totalX, totalY) < 6) {
        return
      }

      isDragging = true
      suppressNextTokenClick = true
    }

    map.setBearing(map.getBearing() + deltaX * 0.5)
    pointerStart.lastX = event.clientX
    event.preventDefault()
  }

  const handlePointerEnd = (event: PointerEvent) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) {
      return
    }

    pointerStart = null

    if (canvas.hasPointerCapture?.(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId)
    }

    if (clickSuppressionTimeout !== null) {
      window.clearTimeout(clickSuppressionTimeout)
    }

    clickSuppressionTimeout = window.setTimeout(() => {
      suppressNextTokenClick = false
      clickSuppressionTimeout = null
    }, 300)
  }

  canvas.addEventListener('pointerdown', handlePointerDown)
  canvas.addEventListener('pointermove', handlePointerMove)
  canvas.addEventListener('pointerup', handlePointerEnd)
  canvas.addEventListener('pointercancel', handlePointerEnd)

  return {
    isClickSuppressed: () => suppressNextTokenClick,
    consumeClickSuppression: () => {
      if (!suppressNextTokenClick) {
        return false
      }

      suppressNextTokenClick = false
      return true
    },
    cleanup: () => {
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerEnd)
      canvas.removeEventListener('pointercancel', handlePointerEnd)

      if (clickSuppressionTimeout !== null) {
        window.clearTimeout(clickSuppressionTimeout)
      }
    }
  }
}
