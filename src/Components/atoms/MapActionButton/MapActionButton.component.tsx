import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button'
import '@/Components/atoms/MapActionButton/MapActionButton.style.css'
import type { MapActionButtonProps } from '@/Components/atoms/MapActionButton/MapActionButton.type'

export const MapActionButton: FC<MapActionButtonProps> = ({
  icon,
  label,
  position,
  onClick,
  stopPropagation = false
}) => (
  <div
    className="map-action-button"
    data-position={position}
    data-stop-propagation={stopPropagation ? 'true' : undefined}
  >
    <Button
      type="button"
      size="control"
      aria-label={label}
      title={label}
      onClick={(event) => {
        if (stopPropagation) event.stopPropagation()
        onClick()
      }}
    >
      {icon}
    </Button>
  </div>
)
