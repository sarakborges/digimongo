import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button/Index'

import '@/Components/Atoms/MapActionButton/MapActionButton.Style.css'
import type { MapActionButtonProps } from '@/Components/Atoms/MapActionButton/MapActionButton.Type'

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
      iconOnly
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
