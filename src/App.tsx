import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { GeoJSONSource } from 'maplibre-gl';
import { GAME_ZOOM, PLAYER_MOVE_SPEED_METERS_PER_SECOND, SPAWN_RADIUS_METERS } from './Constants/Game.constants';
import { createPointCollection, createRadiusPolygon, createRandomTokens, getDistanceInMeters, offsetCoordinates } from './Helpers/Geo/Geo.helpers';
import type { Coordinates, TestToken } from './Types';
import { useGameMap } from './Helpers/Systems/Map/useGameMap.hook';
import { Joystick } from './Components/Joystick';
import { LoadingScreen } from './Components/LoadingScreen';
import { MapAttribution } from './Components/MapAttribution';
export default function App() {
  const positionRef = useRef<Coordinates | null>(null);
  const tokensRef = useRef<TestToken[]>([]);
  const joystickInputRef = useRef({ x: 0, y: 0 });
  const tokenGenerationRef = useRef(0);
  const gpsAttemptRef = useRef<number | null>(null);

  const [loadingFinished, setLoadingFinished] = useState(false);
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [tokens, setTokens] = useState<TestToken[]>([]);
  const [locationAttempt, setLocationAttempt] = useState(0);
  const [error, setError] = useState('');

  const hasInitialPosition = position !== null;
  const { mapContainerRef, mapRef, mapReady } = useGameMap({
    initialPosition: position,
    positionRef,
    tokensRef,
  });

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
    if (gpsAttemptRef.current === locationAttempt) return;
    gpsAttemptRef.current = locationAttempt;

    if (!('geolocation' in navigator)) {
      setError('Este navegador não oferece suporte à localização.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const startingPosition = {
          latitude: coords.latitude,
          longitude: coords.longitude,
          accuracy: coords.accuracy,
        };

        positionRef.current = startingPosition;
        setPosition(startingPosition);
        tokenGenerationRef.current = 0;
        setTokens(createRandomTokens(startingPosition, tokenGenerationRef.current));
        setError('');
      },
      (geoError) => {
        const messages: Record<number, string> = {
          1: 'Permissão de localização negada. Libere o acesso nas configurações do navegador.',
          2: 'Não foi possível determinar sua localização.',
          3: 'A localização demorou demais para responder. Tente novamente.',
        };

        setError(messages[geoError.code] ?? 'Ocorreu um erro ao obter sua localização.');
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 20000,
      },
    );
  }, [locationAttempt]);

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

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady) return;

    let animationFrame = 0;
    let previousFrameTime = 0;
    let stateSyncElapsed = 0;

    const movePlayer = (timestamp: number) => {
      if (previousFrameTime === 0) previousFrameTime = timestamp;
      const deltaSeconds = Math.min((timestamp - previousFrameTime) / 1000, 0.05);
      previousFrameTime = timestamp;

      const input = joystickInputRef.current;
      if (Math.abs(input.x) > 0.01 || Math.abs(input.y) > 0.01) {
        const currentPosition = positionRef.current;

        if (currentPosition) {
          const nextPosition = offsetCoordinates(
            currentPosition,
            input.x * PLAYER_MOVE_SPEED_METERS_PER_SECOND * deltaSeconds,
            -input.y * PLAYER_MOVE_SPEED_METERS_PER_SECOND * deltaSeconds,
          );

          positionRef.current = nextPosition;
          map.jumpTo({
            center: [nextPosition.longitude, nextPosition.latitude],
            zoom: GAME_ZOOM,
          });

          stateSyncElapsed += deltaSeconds;
          if (stateSyncElapsed >= 0.05) {
            setPosition(nextPosition);
            stateSyncElapsed = 0;
          }
        }
      } else {
        stateSyncElapsed = 0;
      }

      animationFrame = requestAnimationFrame(movePlayer);
    };

    animationFrame = requestAnimationFrame(movePlayer);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [mapReady]);

  function retryLocation() {
    setError('');
    setLocationAttempt((current) => current + 1);
  }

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
