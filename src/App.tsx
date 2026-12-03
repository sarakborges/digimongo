import { useEffect, useRef, useState } from 'react';
import {
  AttributionControl,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

type Coordinates = {
  latitude: number;
  longitude: number;
  accuracy: number;
};

const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

setWorkerUrl(workerUrl);

export default function App() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const playerMarkerRef = useRef<Marker | null>(null);

  const [position, setPosition] = useState<Coordinates | null>(null);
  const [watching, setWatching] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const map = new MapLibreMap({
      container: mapContainerRef.current,
      style: MAP_STYLE_URL,
      center: [-51.2177, -30.0346],
      zoom: 16,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new AttributionControl({ compact: true }), 'bottom-left');

    map.once('style.load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none');
        }
      }
    });

    return () => {
      playerMarkerRef.current?.remove();
      playerMarkerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!watching) return;

    if (!('geolocation' in navigator)) {
      setError('Este navegador não oferece suporte à localização.');
      setWatching(false);
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        setPosition({
          latitude: coords.latitude,
          longitude: coords.longitude,
          accuracy: coords.accuracy,
        });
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

    if (!map || !position) return;

    const coordinates: [number, number] = [position.longitude, position.latitude];

    if (!playerMarkerRef.current) {
      const markerElement = document.createElement('div');
      markerElement.className = 'player-marker';
      markerElement.innerHTML =
        '<span class="player-marker__pulse"></span><span class="player-marker__core"></span>';

      playerMarkerRef.current = new Marker({
        element: markerElement,
        anchor: 'center',
      })
        .setLngLat(coordinates)
        .addTo(map);
    } else {
      playerMarkerRef.current.setLngLat(coordinates);
    }

    map.flyTo({
      center: [position.longitude, position.latitude],
      zoom: Math.max(map.getZoom(), 17),
      duration: 800,
    });
  }, [position]);

  function toggleLocation() {
    setError('');
    setWatching((current) => !current);
  }

  function recenter() {
    const map = mapRef.current;

    if (!map || !position) return;

    map.flyTo({
      center: [position.longitude, position.latitude],
      zoom: Math.max(map.getZoom(), 17),
      duration: 600,
    });
  }

  return (
    <main className="game">
      <div
        ref={mapContainerRef}
        className="game__map"
        aria-label="Mapa da região do jogador"
      />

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
          {watching && position ? 'GPS ativo' : 'GPS desligado'}
        </div>
      </header>

      <section className="location-panel">
        {error && (
          <p className="location-panel__error" role="alert">
            {error}
          </p>
        )}
        {position ? (
          <div className="location-panel__coordinates">
            <strong>Você está no mapa</strong>
            <span>Precisão aproximada: {Math.round(position.accuracy)} m</span>
          </div>
        ) : (
          <div className="location-panel__coordinates">
            <strong>Pronto para explorar?</strong>
            <span>Ative o GPS para aparecer no mapa.</span>
          </div>
        )}
        <button className="location-button" type="button" onClick={toggleLocation}>
          <span aria-hidden="true">{watching ? 'Ⅱ' : '⌖'}</span>
          {watching ? 'Parar GPS' : 'Usar minha localização'}
        </button>
      </section>

      {position && (
        <button
          className="recenter-button"
          type="button"
          onClick={recenter}
          aria-label="Centralizar no jogador"
        >
          ⌖
        </button>
      )}
    </main>
  );
}
