import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import type { Map as MapLibreMap, GeoJSONSource } from 'maplibre-gl';
import { SPAWN_RADIUS_METERS } from '../../../Constants/Game.constants';
import { createPointCollection, createRandomTokens, getDistanceInMeters } from '../../Geo/Geo.helpers';
import type { Coordinates, TestToken } from '../../../Types';

type UseSpawnTokensProps = {
  position: Coordinates | null;
  mapRef: MutableRefObject<MapLibreMap | null>;
  mapReady: boolean;
  tokensRef: MutableRefObject<TestToken[]>;
};

export function useSpawnTokens({ position, mapRef, mapReady, tokensRef }: UseSpawnTokensProps) {
  const tokenGenerationRef = useRef(0);
  const [tokens, setTokens] = useState<TestToken[]>([]);
  const nearbyTokens = useMemo(
    () => position ? tokens.filter((token) => getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS) : [],
    [position, tokens],
  );

  useEffect(() => {
    if (!position) return;
    tokenGenerationRef.current = 0;
    setTokens(createRandomTokens(position, tokenGenerationRef.current));
  }, [position === null]);

  useEffect(() => {
    tokensRef.current = nearbyTokens;
    const map = mapRef.current;
    if (!map || !mapReady || !position) return;
    const tokenSource = map.getSource('spawn-tokens') as GeoJSONSource | undefined;
    tokenSource?.setData(createPointCollection(nearbyTokens));
  }, [mapReady, nearbyTokens, position]);

  useEffect(() => {
    if (!position || tokens.length === 0 || nearbyTokens.length >= 4) return;
    tokenGenerationRef.current += 1;
    const newTokens = createRandomTokens(position, tokenGenerationRef.current);
    setTokens((currentTokens) => [
      ...currentTokens.filter((token) => getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS * 2),
      ...newTokens,
    ]);
  }, [nearbyTokens.length, position, tokens.length]);

  return { nearbyTokens };
}
