import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { GameToastItem } from '@/Components/Main/Game/GameToastItem'
import '@/Components/organisms/ToastStack/ToastStack.style.css'
import type { ToastStackProps } from '@/Components/organisms/ToastStack/ToastStack.type'

export const ToastStack: FC<ToastStackProps> = ({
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
