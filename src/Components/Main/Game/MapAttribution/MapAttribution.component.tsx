import type { FC } from 'react';
import './MapAttribution.style.css';

export const MapAttribution: FC = () => (
  <div className="map-attribution" aria-label="Créditos do mapa">
    <a href="https://openmaptiles.org/" target="_blank" rel="noreferrer">
      © OpenMapTiles
    </a>
    {' · '}
    <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
      OpenStreetMap contributors
    </a>
  </div>
);
