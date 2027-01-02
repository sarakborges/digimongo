import type {
  MapSurfaceProps
} from '@/Components/Atoms/MapSurface/MapSurface.Type'

import '@/Components/Atoms/MapSurface/MapSurface.Style.css'

export function MapSurface({
  containerRef,
  isVisible,
  label
}: MapSurfaceProps) {
  return (
    <div
      ref={containerRef}
      className="map-surface"
      data-visible={isVisible}
      aria-label={label}
    />
  )
}
