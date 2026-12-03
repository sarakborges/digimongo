import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import type { GeoJSONSource } from 'maplibre-gl';
import { SPAWN_RADIUS_METERS } from './Constants/Game.constants';
import { createPointCollection, createRadiusPolygon, createRandomTokens, getDistanceInMeters } from './Helpers/Geo/Geo.helpers';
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

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady || !position) return;

    const radiusSource = map.getSource('player-range') as GeoJSONSource | undefined;
    const playerSource = map.getSource('player-position') as GeoJSONSource | undefined;

    radiusSource?.setData(createRadiusPolygon(position, SPAWN_RADIUS_METERS));
    playerSource?.setData(
      createPointCollection([{ id: 'player', ...position }]),
    );
  }, [mapReady, position]);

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
      ...currentTokens.filter(
        (token) => getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS * 2,
      ),
      ...newTokens,
    ]);
  }, [nearbyTokens.length, position, tokens.length]);

  return (
    <main className="game">
      {position && (
        <div
          ref={mapContainerRef}
          className={`game__map ${mapReady ? 'game__map--visible' : ''}`}
          aria-label="Mapa da região do jogador"
        />
      )}

      {mapReady && (
        <Joystick
          onInputChange={(input) => {
            joystickInputRef.current = input;
          }}
        />
      )}

      {mapReady && <MapAttribution />}

      {!loadingFinished && (
        <LoadingScreen
          error={error}
          mapReady={mapReady}
          onRetry={retryLocation}
          onFinished={() => setLoadingFinished(true)}
        />
      )}
    </main>
  );
}
