import { useEffect, useState } from 'react';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';

type Coordinates = {
  latitude: number;
  longitude: number;
  accuracy: number;
};

const playerIcon = L.divIcon({
  className: 'player-marker',
  html: '<span class="player-marker__pulse"></span><span class="player-marker__core"></span>',
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

function FollowPlayer({ position }: { position: Coordinates | null }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo([position.latitude, position.longitude], Math.max(map.getZoom(), 17), {
        duration: 0.8,
      });
    }
  }, [map, position]);

  return null;
}

export default function App() {
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [watching, setWatching] = useState(false);
  const [error, setError] = useState('');
  const [accuracy, setAccuracy] = useState<number | null>(null);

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
        setAccuracy(coords.accuracy);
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

  function toggleLocation() {
    setError('');
    setWatching((current) => !current);
  }

  function recenter() {
    if (position) {
      window.dispatchEvent(
        new CustomEvent('digimongo:recenter', {
          detail: [position.latitude, position.longitude],
        }),
      );
    }
  }

  return (
    <main className="game">
      <MapContainer
        center={[-30.0346, -51.2177]}
        zoom={16}
        zoomControl={false}
        className="game__map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {position && (
          <Marker
            position={[position.latitude, position.longitude]}
            icon={playerIcon}
            keyboard={false}
          />
        )}
        <FollowPlayer position={position} />
        <MapControls position={position} />
      </MapContainer>

      <header className="hud">
        <div className="hud__brand">
          <span className="hud__symbol">D</span>
          <div>
            <strong>DIGIMONGO</strong>
            <span>Digital World Explorer</span>
          </div>
        </div>
        <div className="hud__status">
          <span className={watching && position ? 'status-dot status-dot--active' : 'status-dot'} />
          {watching && position ? 'GPS ativo' : 'GPS desligado'}
        </div>
      </header>

      <section className="location-panel">
        {error && <p className="location-panel__error" role="alert">{error}</p>}
        {position ? (
          <div className="location-panel__coordinates">
            <strong>Você está no mapa</strong>
            <span>Precisão aproximada: {Math.round(accuracy ?? position.accuracy)} m</span>
          </div>
        ) : (
          <div className="location-panel__coordinates">
            <strong>Pronto para explorar?</strong>
            <span>Ative o GPS para aparecer no mapa.</span>
          </div>
        )}
        <button
          className="location-button"
          type="button"
          onClick={toggleLocation}
        >
          <span aria-hidden="true">{watching ? 'Ⅱ' : '⌖'}</span>
          {watching ? 'Parar GPS' : 'Usar minha localização'}
        </button>
      </section>

      {position && (
        <button className="recenter-button" type="button" onClick={recenter} aria-label="Centralizar no jogador">
          ⌖
        </button>
      )}
    </main>
  );
}

function MapControls({ position }: { position: Coordinates | null }) {
  const map = useMap();

  useEffect(() => {
    const handleRecenter = (event: Event) => {
      const coordinates = (event as CustomEvent<[number, number]>).detail;
      map.flyTo(coordinates, Math.max(map.getZoom(), 17), { duration: 0.6 });
    };

    window.addEventListener('digimongo:recenter', handleRecenter);
    return () => window.removeEventListener('digimongo:recenter', handleRecenter);
  }, [map, position]);

  return null;
}