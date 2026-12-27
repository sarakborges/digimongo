import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { GameToastItem } from '@/Components/Main/Game/GameToastItem'
import '@/Components/Main/Game/GameToastStack/GameToastStack.style.css'
import type { GameToastStackProps } from '@/Components/Main/Game/GameToastStack/GameToastStack.type'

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
