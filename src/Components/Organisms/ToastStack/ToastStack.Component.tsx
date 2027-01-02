import type { FC } from 'react'

import type { ToastStackProps } from './ToastStack.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { ToastItem } from '@/Components/Molecules/ToastItem/Index'

import './ToastStack.Style.css'

export const ToastStack: FC<ToastStackProps> = ({ toasts, onDismiss }) => (
  <div
    className="game-toast-stack"
    aria-label={getTexts('GAME_TOASTS_LABEL')}
    aria-live="polite"
    aria-relevant="additions"
  >
    {toasts.map((toast) => (
      <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
    ))}
  </div>
)
