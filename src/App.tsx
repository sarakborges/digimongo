import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import type { GeoJSONSource } from 'maplibre-gl';
import { SPAWN_RADIUS_METERS } from './Constants/Game.constants';
import { createPointCollection, createRadiusPolygon, getDistanceInMeters } from './Helpers/Geo/Geo.helpers';
import type { Coordinates, TestToken } from './Types';
import { useGameMap } from './Helpers/Systems/Map/useGameMap.hook';
import { usePlayerMovement } from './Helpers/Systems/Player/usePlayerMovement.hook';
import { usePlayerLocation } from './Helpers/Systems/Player/usePlayerLocation.hook';
import { Joystick } from './Components/Joystick';
import { LoadingScreen } from './Components/LoadingScreen';
import { MapAttribution } from './Components/MapAttribution';
export default function App() {
  const tokensRef = useRef<TestToken[]>([]);
  const joystickInputRef = useRef({ x: 0, y: 0 });
  const tokenGenerationRef = useRef(0);

  const [loadingFinished, setLoadingFinished] = useState(false);
  const [tokens, setTokens] = useState<TestToken[]>([]);

  const handlePositionFound = useCallback((startingPosition: Coordinates) => {
    tokenGenerationRef.current = 0;
    setTokens(createRandomTokens(startingPosition, tokenGenerationRef.current));
  }, []);
  const { position, setPosition, positionRef, error, retryLocation } = usePlayerLocation({
    onPositionFound: handlePositionFound,
  });

  const { mapContainerRef, mapRef, mapReady } = useGameMap({
    initialPosition: position,
    positionRef,
    tokensRef,
  });
  usePlayerMovement({ mapRef, mapReady, positionRef, setPosition, joystickInputRef });

  const nearbyTokens = useMemo(
    () =>
      position
        ? tokens.filter(
            (token) => getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS,
          )
        : [],
    [position, tokens],
  );


