import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AttributionControl,
  Map as MapLibreMap,
  Marker,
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

setWorkerUrl(workerUrl);

function createRandomTokens(center: Coordinates): TestToken[] {
  const earthRadius = 6_371_008.8;
  const latitude = (center.latitude * Math.PI) / 180;
  const longitude = (center.longitude * Math.PI) / 180;

  return Array.from({ length: TEST_TOKEN_COUNT }, (_, index) => {
    const angularDistance =
      (Math.sqrt(Math.random()) * SPAWN_RADIUS_METERS) / earthRadius;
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
      id: `test-token-${index + 1}`,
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

function createPlayerMarker(map: MapLibreMap, position: Coordinates): Marker {
  const markerElement = document.createElement('div');
  markerElement.className = 'player-marker';
  markerElement.innerHTML =
    '<span class="player-marker__pulse"></span><span class="player-marker__core"></span>';

  return new Marker({
    element: markerElement,
    anchor: 'center',
  })
    .setLngLat([position.longitude, position.latitude])
    .addTo(map);
}

export default function App() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const playerMarkerRef = useRef<Marker | null>(null);
  const tokenMarkersRef = useRef<Map<string, Marker>>(new Map());
  const hasCenteredOnPlayerRef = useRef(false);

  const [mapReady, setMapReady] = useState(false);
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [tokens, setTokens] = useState<TestToken[]>([]);
  const [watching, setWatching] = useState(true);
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
      interactive: false,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new AttributionControl({ compact: true }), 'bottom-left');

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none');
        }
      }

      map.addSource('player-range', {
        type: 'geojson',
        data: createRadiusPolygon(initialPosition, SPAWN_RADIUS_METERS),
      });

      map.addLayer({
        id: 'player-range-fill',
        type: 'fill',
        source: 'player-range',
        paint: {
          'fill-color': '#52a9d5',
          'fill-opacity': 0.12,
        },
      });

      map.addLayer({
        id: 'player-range-outline',
        type: 'line',
        source: 'player-range',
        paint: {
          'line-color': '#328fc4',
          'line-width': 1.5,
          'line-opacity': 0.75,
        },
      });

      playerMarkerRef.current = createPlayerMarker(map, initialPosition);
      hasCenteredOnPlayerRef.current = true;
      setMapReady(true);
    });

    return () => {
      playerMarkerRef.current?.remove();
      playerMarkerRef.current = null;

      for (const marker of tokenMarkersRef.current.values()) {
        marker.remove();
      }
      tokenMarkersRef.current.clear();

      map.remove();
      mapRef.current = null;
      hasCenteredOnPlayerRef.current = false;
      setMapReady(false);
    };
  }, [hasInitialPosition]);

  useEffect(() => {
    if (!watching) return;

    if (!('geolocation' in navigator)) {
      setError('Este navegador não oferece suporte à localização.');
      setWatching(false);
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        const nextPosition = {
          latitude: coords.latitude,
          longitude: coords.longitude,
          accuracy: coords.accuracy,
        };

        setPosition(nextPosition);
        setTokens((currentTokens) =>
          currentTokens.length > 0 ? currentTokens : createRandomTokens(nextPosition),
        );
        setError('');
      },
      (geoError) => {
        const messages: Record<number, string> = {
          1: 'Permissão de localização negada. Libere o acesso nas configurações do navegador.',
          2: 'Não foi possível determinar sua localização.',
          3: 'A localização demorou demais para responder. Tente novamente.',
        };

        setError(messages[geoError.code] ?? 'Ocorreu um erro ao obter sua localização.');
        setWatching(false);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 20000,
      },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [watching]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady || !position) return;

    const coordinates: [number, number] = [position.longitude, position.latitude];
    const radiusSource = map.getSource('player-range') as GeoJSONSource | undefined;

    radiusSource?.setData(createRadiusPolygon(position, SPAWN_RADIUS_METERS));

    if (!playerMarkerRef.current) {
      playerMarkerRef.current = createPlayerMarker(map, position);
    } else {
      playerMarkerRef.current.setLngLat(coordinates);
    }

    map.easeTo({
      center: coordinates,
      zoom: GAME_ZOOM,
      duration: hasCenteredOnPlayerRef.current ? 350 : 800,
      essential: true,
    });

    hasCenteredOnPlayerRef.current = true;
  }, [mapReady, position]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady || !position) return;

    const visibleTokenIds = new Set(nearbyTokens.map((token) => token.id));

    for (const [tokenId, marker] of tokenMarkersRef.current) {
      if (!visibleTokenIds.has(tokenId)) {
        marker.remove();
        tokenMarkersRef.current.delete(tokenId);
      }
    }

    for (const token of nearbyTokens) {
      if (tokenMarkersRef.current.has(token.id)) continue;

      const markerElement = document.createElement('div');
      markerElement.className = 'spawn-token';
      markerElement.setAttribute('role', 'img');
      markerElement.setAttribute('aria-label', 'Token de teste');

      const marker = new Marker({
        element: markerElement,
        anchor: 'center',
      })
        .setLngLat([token.longitude, token.latitude])
        .addTo(map);

      tokenMarkersRef.current.set(token.id, marker);
    }
  }, [mapReady, nearbyTokens, position]);

  function retryLocation() {
    setError('');
    setWatching(true);
  }

  function toggleLocation() {
    setError('');
    setWatching((current) => !current);
  }

  return (
    <main className="game">
      {position && (
        <div
          ref={mapContainerRef}
          className="game__map"
          aria-label="Mapa da região do jogador"
        />
      )}

      {mapReady ? (
        <>
          <header className="hud">
            <div className="hud__brand">
              <span className="hud__symbol">D</span>
              <div>
                <strong>DIGIMONGO</strong>
                <span>Digital World Explorer</span>
              </div>
            </div>
            <div className="hud__status">
              <span
                className={
                  watching && position ? 'status-dot status-dot--active' : 'status-dot'
                }
              />
              {watching && position ? 'GPS ativo' : 'GPS pausado'}
            </div>
          </header>

          <section className="location-panel">
            {error && (
              <p className="location-panel__error" role="alert">
                {error}
              </p>
            )}
            <div className="location-panel__coordinates">
              <strong>Você está no mapa</strong>
              <span>
                {nearbyTokens.length} tokens no raio de {SPAWN_RADIUS_METERS} m
              </span>
            </div>
            <button className="location-button" type="button" onClick={toggleLocation}>
              <span aria-hidden="true">{watching ? 'Ⅱ' : '⌖'}</span>
              {watching ? 'Pausar GPS' : 'Retomar GPS'}
            </button>
          </section>
        </>
      ) : (
        <section className="loading-screen" role="status" aria-live="polite">
          <div className="loading-screen__content">
            <span className="loading-screen__symbol" aria-hidden="true">
              D
            </span>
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
