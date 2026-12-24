import type { GameScreenStateProps } from './GameScreenState.type'

import './GameScreenState.style.css'

export function GameScreenState(props: GameScreenStateProps) {
  if (props.variant === 'loading') {
    return (
      <p className="game-screen-state" data-variant="loading" role="status">
        {props.message}
      </p>
    )
  }

  if (props.variant === 'error') {
    return (
      <div className="game-screen-state" data-variant="error" role="alert">
        <h2 className="game-screen-state-title">{props.title}</h2>
        <p className="game-screen-state-description">{props.description}</p>
      </div>
    )
  }

  return (
    <div
      className="game-screen-state"
      data-variant={props.variant}
    >
      <span className="game-screen-state-title">{props.title}</span>
      {props.description && (
        <p className="game-screen-state-description">{props.description}</p>
      )}
    </div>
  )
}
