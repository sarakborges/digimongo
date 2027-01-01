import type { FC } from 'react'

import type { MapActionButtonProps } from './MapActionButton.Type'

import { Button } from '@/DesignSystem/Button/Index'

import './MapActionButton.Style.css'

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
