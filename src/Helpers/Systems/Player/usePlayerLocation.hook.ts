import { useEffect, useRef, useState } from 'react';
import type { Coordinates } from '../../../Types';

type UsePlayerLocationProps = {
  onPositionFound: (position: Coordinates) => void;
};

export function usePlayerLocation({ onPositionFound }: UsePlayerLocationProps) {
  const positionRef = useRef<Coordinates | null>(null);
  const gpsAttemptRef = useRef<number | null>(null);
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [locationAttempt, setLocationAttempt] = useState(0);
  const [error, setError] = useState('');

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
        onPositionFound(startingPosition);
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
  }, [locationAttempt, onPositionFound]);

  function retryLocation() {
    setError('');
    setLocationAttempt((current) => current + 1);
  }

  return { position, setPosition, positionRef, error, retryLocation };
}
