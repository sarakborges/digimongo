import type { FC } from 'react'

import type { GameToast } from '../../../../Types'
import { GameToastItem } from '../GameToastItem'

import { getTexts } from '../../../../Helpers/Language'

import './GameToastStack.style.css'

type GameToastStackProps = {
  toasts: GameToast[]
  onDismiss: (toastId: number) => void
}

export const GameToastStack: FC<GameToastStackProps> = ({
  toasts,
  onDismiss
}) => (
  <div
    className="game-toast-stack"
    aria-label={getTexts('GAME_TOASTS_LABEL')}
    aria-live="polite"
    aria-relevant="additions"
  >
    {toasts.map((toast) => (
      <GameToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
    ))}
  </div>
)
