import type { FC } from 'react'

import { getTexts } from '../../../../Helpers/Language'

import './MapAttribution.style.css'

export const MapAttribution: FC = () => (
  <div
    className="map-attribution"
    aria-label={getTexts('MAP_ATTRIBUTION_LABEL')}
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
)
