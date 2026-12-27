import type { FC } from 'react'

import type { MapAttributionProps } from '@/Components/Main/Game/MapAttribution/MapAttribution.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/MapAttribution/MapAttribution.style.css'

export const MapAttribution: FC<MapAttributionProps> = ({
  visible,
  children
}) => (
  <div className="map-attribution-container">
    <div
      className="map-attribution"
      data-visible={visible}
      aria-label={getTexts('MAP_ATTRIBUTION_LABEL')}
      aria-hidden={!visible}
    >
      <a href="https://openmaptiles.org/" target="_blank" rel="noreferrer">
        {getTexts('MAP_ATTRIBUTION_OPENMAPTILES')}
      </a>
      {getTexts('MAP_ATTRIBUTION_SEPARATOR')}
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noreferrer"
      >
        {getTexts('MAP_ATTRIBUTION_OPENSTREETMAP')}
      </a>
    </div>
    {children}
  </div>
)
