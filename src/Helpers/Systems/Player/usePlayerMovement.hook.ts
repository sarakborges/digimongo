import { useEffect, type Dispatch, type MutableRefObject, type SetStateAction } from 'react';
import type { Map as MapLibreMap } from 'maplibre-gl';
import { GAME_ZOOM, PLAYER_MOVE_SPEED_METERS_PER_SECOND } from '../../../Constants/Game.constants';
import { offsetCoordinates } from '../../Geo/Geo.helpers';
import type { Coordinates } from '../../../Types';

type UsePlayerMovementProps = {
  mapRef: MutableRefObject<MapLibreMap | null>;
  mapReady: boolean;
  positionRef: MutableRefObject<Coordinates | null>;
  setPosition: Dispatch<SetStateAction<Coordinates | null>>;
  joystickInputRef: MutableRefObject<{ x: number; y: number }>;
};

export function usePlayerMovement({
  mapRef,
  mapReady,
  positionRef,
  setPosition,
  joystickInputRef,
}: UsePlayerMovementProps) {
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
}
