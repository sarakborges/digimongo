import type { FC, ReactNode } from 'react'

import { getTexts } from '../../../../Helpers/Language'

import './MapAttribution.style.css'

type MapAttributionProps = {
  visible: boolean
  children: ReactNode
}

export const MapAttribution: FC<MapAttributionProps> = ({
  visible,
  children
}) => (
  <div className="map-attribution-container">
    <div
      className={[
        'map-attribution',
        !visible && 'map-attribution-hidden'
      ]
        .filter(Boolean)
        .join(' ')}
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
