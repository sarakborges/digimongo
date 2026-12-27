import type { FC } from 'react'

import { GameToastItem } from '@/Components/Main/Game/GameToastItem'
import type { GameToastStackProps } from '@/Components/Main/Game/GameToastStack/GameToastStack.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/GameToastStack/GameToastStack.style.css'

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
