import type { FC, TransitionEvent } from 'react';
import './LoadingScreen.style.css';
import { Button } from '../DesignSystem/Button';

type LoadingScreenProps = {
  error: string;
  mapReady: boolean;
  onRetry: () => void;
  onFinished: () => void;
};

export const LoadingScreen: FC<LoadingScreenProps> = ({
  error,
  mapReady,
  onRetry,
  onFinished,
}) => {
  function handleTransitionEnd(event: TransitionEvent<HTMLElement>) {
    if (event.propertyName === 'opacity' && mapReady) onFinished();
  }

  return (
    <section
      className={`loading-screen ${mapReady ? 'loading-screen--leaving' : ''}`}
      role="status"
      aria-live="polite"
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="loading-screen__content">
        {error ? (
          <>
            <h1>Não foi possível localizar você</h1>
            <p>{error}</p>
            <Button type="button" onClick={onRetry}>
              Tentar novamente
            </Button>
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
  );
};
