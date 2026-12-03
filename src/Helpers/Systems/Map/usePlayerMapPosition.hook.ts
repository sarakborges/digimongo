import { useEffect, type MutableRefObject } from 'react';
import type { Map as MapLibreMap, GeoJSONSource } from 'maplibre-gl';
import { SPAWN_RADIUS_METERS } from '../../../Constants/Game.constants';
import { createPointCollection, createRadiusPolygon } from '../../Geo/Geo.helpers';
import type { Coordinates } from '../../../Types';

type UsePlayerMapPositionProps = {
  position: Coordinates | null;
  mapRef: MutableRefObject<MapLibreMap | null>;
  mapReady: boolean;
};

export function usePlayerMapPosition({ position, mapRef, mapReady }: UsePlayerMapPositionProps) {
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !position) return;

    const radiusSource = map.getSource('player-range') as GeoJSONSource | undefined;
    const playerSource = map.getSource('player-position') as GeoJSONSource | undefined;
    radiusSource?.setData(createRadiusPolygon(position, SPAWN_RADIUS_METERS));
    playerSource?.setData(createPointCollection([{ id: 'player', ...position }]));
  }, [mapReady, position, mapRef]);
}
