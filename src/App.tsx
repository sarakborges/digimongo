import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import dorimonTokenUrl from './dorimon.webp';
import { GAME_ZOOM, JOYSTICK_MAX_OFFSET, MAP_STYLE_URL, PLAYER_MOVE_SPEED_METERS_PER_SECOND, SPAWN_RADIUS_METERS } from './Constants/Game.constants';
import { createPointCollection, createRadiusPolygon, createRandomTokens, getDistanceInMeters, offsetCoordinates } from './Helpers/Geo/Geo.helpers';
import type { Coordinates, TestToken } from './Types';
import { applyMapPalette } from './Helpers/Map/MapStyle.helper';
import { Joystick } from './Components/Joystick';
import { LoadingScreen } from './Components/LoadingScreen';
import { MapAttribution } from './Components/MapAttribution';
import {
  Map as MapLibreMap,
  type GeoJSONSource,
  setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

setWorkerUrl(workerUrl);

function isInsideCircle(
  first: [number, number],
  second: [number, number],
  radius: number,
): boolean {
  const deltaX = first[0] - second[0];
  const deltaY = first[1] - second[1];

  return deltaX * deltaX + deltaY * deltaY <= radius * radius;
}

function getMarkerHit(
  map: MapLibreMap,
  point: [number, number],
  position: Coordinates | null,
  tokens: TestToken[],
): 'player' | 'token' | null {
  if (!position) return null;

  const playerPoint = map.project([position.longitude, position.latitude]);

  if (isInsideCircle([playerPoint.x, playerPoint.y], point, 12)) {
    return 'player';
  }

  for (const token of tokens) {
    const tokenPoint = map.project([token.longitude, token.latitude]);

    if (isInsideCircle([tokenPoint.x, tokenPoint.y], point, 26)) {
      return 'token';
    }
  }

  return null;
}

export default function App() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const positionRef = useRef<Coordinates | null>(null);
  const tokensRef = useRef<TestToken[]>([]);
  const joystickInputRef = useRef({ x: 0, y: 0 });
  const tokenGenerationRef = useRef(0);
  const gpsAttemptRef = useRef<number | null>(null);

  const [mapReady, setMapReady] = useState(false);
  const [loadingFinished, setLoadingFinished] = useState(false);
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [tokens, setTokens] = useState<TestToken[]>([]);
  const [locationAttempt, setLocationAttempt] = useState(0);
  const [error, setError] = useState('');

  const hasInitialPosition = position !== null;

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
    if (!hasInitialPosition || !position || !mapContainerRef.current) return;

    const initialPosition = position;
    const coordinates: [number, number] = [
      initialPosition.longitude,
      initialPosition.latitude,
    ];

    const map = new MapLibreMap({
      container: mapContainerRef.current,
      style: MAP_STYLE_URL,
      center: coordinates,
      zoom: GAME_ZOOM,
      interactive: true,
      dragPan: false,
      scrollZoom: false,
      boxZoom: false,
      dragRotate: false,
      keyboard: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      touchPitch: false,
      attributionControl: false,
    });

    mapRef.current = map;
    let mapDisposed = false;

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none');
        }
      }

      applyMapPalette(map);

      map.addSource('player-range', {
        type: 'geojson',
        data: createRadiusPolygon(initialPosition, SPAWN_RADIUS_METERS),
      });

      map.addLayer({
        id: 'player-range-fill',
        type: 'fill',
        source: 'player-range',
        paint: {
          'fill-color': '#ffb000',
          'fill-opacity': 0.18,
        },
      });

      map.addLayer({
        id: 'player-range-outline',
        type: 'line',
        source: 'player-range',
        paint: {
          'line-color': '#0875c9',
          'line-width': 2.5,
          'line-opacity': 0.95,
        },
      });

      map.addSource('player-position', {
        type: 'geojson',
        data: createPointCollection([{ id: 'player', ...initialPosition }]),
      });

      map.addSource('spawn-tokens', {
        type: 'geojson',
        data: createPointCollection([]),
      });

      map.addLayer({
        id: 'spawn-token-glow',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 12,
          'circle-color': '#0875c9',
          'circle-opacity': 0.28,
          'circle-blur': 0.65,
        },
      });

      map.addLayer({
        id: 'spawn-token-fallback-outline',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 9,
          'circle-color': '#081a35',
          'circle-stroke-color': '#0875c9',
          'circle-stroke-width': 1.5,
        },
      });

      map.addLayer({
        id: 'spawn-token-fallback-body',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 7,
          'circle-color': '#ffe34a',
          'circle-stroke-color': '#081a35',
          'circle-stroke-width': 1,
        },
      });

      map.addLayer({
        id: 'spawn-token-fallback-core',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 4,
          'circle-color': '#f05424',
        },
      });

      map.addLayer({
        id: 'player-position-glow',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 18,
          'circle-color': '#0875c9',
          'circle-opacity': 0.22,
          'circle-blur': 0.7,
        },
      });

      map.addLayer({
        id: 'player-position-outline',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 11,
          'circle-color': '#081a35',
          'circle-stroke-color': '#0875c9',
          'circle-stroke-width': 2.5,
        },
      });

      map.on('click', 'player-position-outline', () => {
        window.alert('hi yourself');
      });

      map.addLayer({
        id: 'player-position-body',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 8,
          'circle-color': '#ffe34a',
          'circle-stroke-color': '#081a35',
          'circle-stroke-width': 1.5,
        },
      });

      map.addLayer({
        id: 'player-position-core',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 4.5,
          'circle-color': '#f05424',
        },
      });

      map.on('mousemove', (event) => {
        const currentPosition = positionRef.current;
        const pointerCoordinates = {
          latitude: event.lngLat.lat,
          longitude: event.lngLat.lng,
        };
        const isInsideSpawnRadius =
          currentPosition !== null &&
          getDistanceInMeters(currentPosition, pointerCoordinates) <= SPAWN_RADIUS_METERS;

        const markerHit = isInsideSpawnRadius
          ? getMarkerHit(
              map,
              [event.point.x, event.point.y],
              currentPosition,
              tokensRef.current,
            )
          : null;

        map.getCanvas().style.cursor = markerHit ? 'pointer' : '';
      });

      const finishMapSetup = () => {
          setMapReady(true);
      };

      const tokenImage = new Image();
      tokenImage.decoding = 'async';
      tokenImage.onload = () => {
        if (mapDisposed) return;

        const spriteSize = 153;
        const canvas = document.createElement('canvas');
        canvas.width = spriteSize;
        canvas.height = spriteSize;

        const context = canvas.getContext('2d');

        if (!context) {
          finishMapSetup();
          return;
        }

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        context.drawImage(tokenImage, 0, 0, spriteSize, spriteSize);

        map.addImage(
          'digimon-token-art',
          context.getImageData(0, 0, spriteSize, spriteSize),
          { pixelRatio: 3 },
        );

        map.addLayer({
          id: 'spawn-token-art',
          type: 'symbol',
          source: 'spawn-tokens',
          layout: {
            'icon-image': 'digimon-token-art',
            'icon-size': 1,
            'icon-anchor': 'center',
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            'icon-padding': 0,
            'icon-rotation-alignment': 'viewport',
            'icon-pitch-alignment': 'viewport',
          },
        });

        map.on('click', 'spawn-token-art', (event) => {
          const currentPosition = positionRef.current;
          const feature = event.features?.find(
            (item) => item.geometry.type === 'Point',
          );

          if (!currentPosition || !feature || feature.geometry.type !== 'Point') {
            return;
          }

          const [longitude, latitude] = feature.geometry.coordinates;
          const markerPoint = map.project([longitude, latitude]);
          const clickPoint: [number, number] = [event.point.x, event.point.y];

          if (
            !isInsideCircle(
              [markerPoint.x, markerPoint.y],
              clickPoint,
              26,
            )
          ) {
            return;
          }

          const clickCoordinates = {
            latitude: event.lngLat.lat,
            longitude: event.lngLat.lng,
          };

          if (
            getDistanceInMeters(currentPosition, clickCoordinates) >
            SPAWN_RADIUS_METERS
          ) {
            return;
          }

          window.alert('omg a digimon!!!');
        });

        for (const layerId of [
          'spawn-token-fallback-outline',
          'spawn-token-fallback-body',
          'spawn-token-fallback-core',
        ]) {
          map.setLayoutProperty(layerId, 'visibility', 'none');
        }

        finishMapSetup();
      };

      tokenImage.onerror = (imageError) => {
        if (mapDisposed) return;

        console.error('Could not load Digimon art.', imageError);
        finishMapSetup();
      };
      tokenImage.src = dorimonTokenUrl;
    });

    return () => {
      mapDisposed = true;
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [hasInitialPosition]);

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
