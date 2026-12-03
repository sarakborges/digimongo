import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import dorimonTokenUrl from './dorimon.webp';
import {
  Map as MapLibreMap,
  type GeoJSONSource,
  setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

type Coordinates = {
  latitude: number;
  longitude: number;
  accuracy: number;
};

type TestToken = {
  id: string;
  latitude: number;
  longitude: number;
};

const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';
const GAME_ZOOM = 18;
const SPAWN_RADIUS_METERS = 50;
const TEST_TOKEN_COUNT = 8;
const PLAYER_MOVE_SPEED_METERS_PER_SECOND = 3;
const JOYSTICK_MAX_OFFSET = 34;

setWorkerUrl(workerUrl);

function createRandomTokens(center: Coordinates, generation = 0): TestToken[] {
  const earthRadius = 6_371_008.8;
  const latitude = (center.latitude * Math.PI) / 180;
  const longitude = (center.longitude * Math.PI) / 180;

  return Array.from({ length: TEST_TOKEN_COUNT }, (_, index) => {
    const distanceMeters = Math.sqrt(Math.random()) * SPAWN_RADIUS_METERS;
    const angularDistance = distanceMeters / earthRadius;
    const bearing = Math.random() * Math.PI * 2;
    const targetLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance) +
        Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing),
    );
    const targetLongitude =
      longitude +
      Math.atan2(
        Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
        Math.cos(angularDistance) - Math.sin(latitude) * Math.sin(targetLatitude),
      );

    return {
      id: `test-token-${generation}-${index + 1}`,
      latitude: (targetLatitude * 180) / Math.PI,
      longitude: (targetLongitude * 180) / Math.PI,
    };
  });
}

function getDistanceInMeters(
  first: Pick<Coordinates, 'latitude' | 'longitude'>,
  second: Pick<Coordinates, 'latitude' | 'longitude'>,
): number {
  const earthRadius = 6_371_008.8;
  const latitudeDelta = ((second.latitude - first.latitude) * Math.PI) / 180;
  const longitudeDelta = ((second.longitude - first.longitude) * Math.PI) / 180;
  const firstLatitude = (first.latitude * Math.PI) / 180;
  const secondLatitude = (second.latitude * Math.PI) / 180;

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDelta / 2) ** 2;

  const safeHaversine = Math.min(1, Math.max(0, haversine));

  return (
    2 *
    earthRadius *
    Math.atan2(Math.sqrt(safeHaversine), Math.sqrt(1 - safeHaversine))
  );
}

function offsetCoordinates(
  origin: Coordinates,
  eastMeters: number,
  northMeters: number,
): Coordinates {
  const earthRadius = 6_371_008.8;
  const latitudeRadians = (origin.latitude * Math.PI) / 180;

  return {
    ...origin,
    latitude: origin.latitude + (northMeters / earthRadius) * (180 / Math.PI),
    longitude:
      origin.longitude +
      (eastMeters / (earthRadius * Math.cos(latitudeRadians))) *
        (180 / Math.PI),
  };
}
function createRadiusPolygon(center: Coordinates, radius: number) {
  const earthRadius = 6_371_008.8;
  const angularDistance = radius / earthRadius;
  const latitude = (center.latitude * Math.PI) / 180;
  const longitude = (center.longitude * Math.PI) / 180;
  const coordinates: [number, number][] = [];

  for (let step = 0; step <= 64; step += 1) {
    const bearing = (step / 64) * Math.PI * 2;
    const targetLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance) +
        Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing),
    );
    const targetLongitude =
      longitude +
      Math.atan2(
        Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
        Math.cos(angularDistance) - Math.sin(latitude) * Math.sin(targetLatitude),
      );

    coordinates.push([
      (targetLongitude * 180) / Math.PI,
      (targetLatitude * 180) / Math.PI,
    ]);
  }

  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [coordinates],
    },
  };
}

function createPointCollection(
  points: Array<Pick<TestToken, 'id' | 'latitude' | 'longitude'>>,
) {
  return {
    type: 'FeatureCollection' as const,
    features: points.map((point) => ({
      type: 'Feature' as const,
      properties: { id: point.id },
      geometry: {
        type: 'Point' as const,
        coordinates: [point.longitude, point.latitude] as [number, number],
      },
    })),
  };
}

type MapPaintOverride = {
  layerId: string;
  property: 'background-color' | 'fill-color' | 'fill-outline-color' | 'line-color';
  color: string;
};

function applyMapPalette(map: MapLibreMap) {
  const palette: MapPaintOverride[] = [
    // Digital terrain: near-black indigo with clearly separated city blocks.
    { layerId: 'background', property: 'background-color', color: '#050817' },
    { layerId: 'landuse_residential', property: 'fill-color', color: '#17132f' },
    { layerId: 'building', property: 'fill-color', color: '#44346f' },
    { layerId: 'building', property: 'fill-outline-color', color: '#9474d5' },

    // Biomes: emerald and turquoise rather than more blue-grey.
    { layerId: 'park', property: 'fill-color', color: '#075443' },
    { layerId: 'landcover_wood', property: 'fill-color', color: '#0c765f' },
    { layerId: 'landcover_ice_shelf', property: 'fill-color', color: '#28658c' },
    { layerId: 'landcover_glacier', property: 'fill-color', color: '#28658c' },

    // Water: saturated cobalt with cyan waterways.
    { layerId: 'water', property: 'fill-color', color: '#074b91' },
    { layerId: 'waterway', property: 'line-color', color: '#20e0dc' },

    // Local paths in teal; main avenues in bright cyan.
    { layerId: 'highway_path', property: 'line-color', color: '#239b9b' },
    { layerId: 'highway_minor', property: 'line-color', color: '#28748f' },
    { layerId: 'highway_major_casing', property: 'line-color', color: '#8c4bd1' },
    { layerId: 'highway_major_inner', property: 'line-color', color: '#32e4ee' },
    { layerId: 'highway_major_subtle', property: 'line-color', color: '#5a459f' },

    // Motorways in coral/orange, clearly distinct from local roads.
    { layerId: 'highway_motorway_casing', property: 'line-color', color: '#a63f83' },
    { layerId: 'highway_motorway_inner', property: 'line-color', color: '#ff9362' },
    { layerId: 'highway_motorway_subtle', property: 'line-color', color: '#713b86' },
    { layerId: 'highway_motorway_bridge_casing', property: 'line-color', color: '#a63f83' },
    { layerId: 'highway_motorway_bridge_inner', property: 'line-color', color: '#ff9362' },

    // Airfields and piers use amber tones.
    { layerId: 'aeroway-taxiway', property: 'line-color', color: '#c58b49' },
    { layerId: 'aeroway-runway-casing', property: 'line-color', color: '#c58b49' },
    { layerId: 'aeroway-area', property: 'fill-color', color: '#39274e' },
    { layerId: 'aeroway-runway', property: 'line-color', color: '#ffd16a' },
    { layerId: 'road_area_pier', property: 'fill-color', color: '#5a3a68' },
    { layerId: 'road_pier', property: 'line-color', color: '#efb65e' },

    // Railways use a clear magenta/violet signal.
    { layerId: 'railway_transit', property: 'line-color', color: '#e66bff' },
    { layerId: 'railway_transit_dashline', property: 'line-color', color: '#693c91' },
    { layerId: 'railway_service', property: 'line-color', color: '#c66aff' },
    { layerId: 'railway_service_dashline', property: 'line-color', color: '#593a82' },
    { layerId: 'railway', property: 'line-color', color: '#ff6fcf' },
    { layerId: 'railway_dashline', property: 'line-color', color: '#713d99' },

    // Boundaries remain subdued so the play area stays prominent.
    { layerId: 'boundary_2', property: 'line-color', color: '#6c568a' },
    { layerId: 'boundary_3', property: 'line-color', color: '#594a78' },
    { layerId: 'boundary_disputed', property: 'line-color', color: '#a24a8b' },
  ];

  for (const override of palette) {
    if (map.getLayer(override.layerId)) {
      map.setPaintProperty(
        override.layerId,
        override.property,
        override.color,
      );
    }
  }
}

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
  const joystickPointerIdRef = useRef<number | null>(null);
  const tokenGenerationRef = useRef(0);
  const gpsAttemptRef = useRef<number | null>(null);
  const hasCenteredOnPlayerRef = useRef(false);

  const [mapReady, setMapReady] = useState(false);
  const [loadingFinished, setLoadingFinished] = useState(false);
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [tokens, setTokens] = useState<TestToken[]>([]);
  const [locationAttempt, setLocationAttempt] = useState(0);
  const [error, setError] = useState('');
  const [joystickOffset, setJoystickOffset] = useState({ x: 0, y: 0 });
  const [joystickActive, setJoystickActive] = useState(false);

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
        hasCenteredOnPlayerRef.current = true;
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
      hasCenteredOnPlayerRef.current = false;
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
  function updateJoystick(event: ReactPointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;
    const distance = Math.hypot(deltaX, deltaY);
    const scale =
      distance > JOYSTICK_MAX_OFFSET ? JOYSTICK_MAX_OFFSET / distance : 1;
    const x = deltaX * scale;
    const y = deltaY * scale;

    if (Math.hypot(x, y) < 4) {
      joystickInputRef.current = { x: 0, y: 0 };
      setJoystickOffset({ x: 0, y: 0 });
      return;
    }

    joystickInputRef.current = {
      x: x / JOYSTICK_MAX_OFFSET,
      y: y / JOYSTICK_MAX_OFFSET,
    };
    setJoystickOffset({ x, y });
  }

  function handleJoystickPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.preventDefault();
    joystickPointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    setJoystickActive(true);
    updateJoystick(event);
  }

  function handleJoystickPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (joystickPointerIdRef.current !== event.pointerId) return;
    updateJoystick(event);
  }

  function releaseJoystick(event: ReactPointerEvent<HTMLDivElement>) {
    if (joystickPointerIdRef.current !== event.pointerId) return;
    joystickPointerIdRef.current = null;
    joystickInputRef.current = { x: 0, y: 0 };
    setJoystickOffset({ x: 0, y: 0 });
    setJoystickActive(false);
  }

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
        <div
          className={`joystick ${joystickActive ? 'joystick--active' : ''}`}
          onPointerDown={handleJoystickPointerDown}
          onPointerMove={handleJoystickPointerMove}
          onPointerUp={releaseJoystick}
          onPointerCancel={releaseJoystick}
          onLostPointerCapture={releaseJoystick}
          role="group"
          aria-label="Joystick de movimento"
        >
          <span className="joystick__guide" aria-hidden="true" />
          <span
            className="joystick__stick"
            style={{ transform: `translate(calc(-50% + ${joystickOffset.x}px), calc(-50% + ${joystickOffset.y}px))` }}
            aria-hidden="true"
          />
        </div>
      )}

      {mapReady && (
        <div className="map-attribution" aria-label="Créditos do mapa">
          <a href="https://openmaptiles.org/" target="_blank" rel="noreferrer">
            © OpenMapTiles
          </a>
          {' · '}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
          >
            OpenStreetMap contributors
          </a>
        </div>
      )}

      {!loadingFinished && (
        <section
          className={`loading-screen ${mapReady ? 'loading-screen--leaving' : ''}`}
          role="status"
          aria-live="polite"
          onTransitionEnd={(event) => {
            if (event.propertyName === 'opacity' && mapReady) {
              setLoadingFinished(true);
            }
          }}
        >
          <div className="loading-screen__content">
            {error ? (
              <>
                <h1>Não foi possível localizar você</h1>
                <p>{error}</p>
                <button
                  className="loading-screen__retry"
                  type="button"
                  onClick={retryLocation}
                >
                  Tentar novamente
                </button>
              </>
            ) : (
              <>
                <span className="loading-screen__spinner" aria-hidden="true" />
                <h1>Localizando jogador...</h1>
                <p>Estamos obtendo sua posição GPS para preparar o mapa.</p>
              </>
            )}

          </div>
        </section>
      )}
    </main>
  );
}
